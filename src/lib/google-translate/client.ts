import "server-only";

import { createSign } from "node:crypto";
import { readFile } from "node:fs/promises";
import path from "node:path";

type ServiceAccount = {
  client_email: string;
  private_key: string;
  project_id: string;
  token_uri?: string;
};

type GoogleToken = { accessToken: string; expiresAt: number };

let tokenCache: GoogleToken | null = null;
let credentialsCache: ServiceAccount | null = null;

function base64Url(value: string | Buffer): string {
  return Buffer.from(value).toString("base64url");
}

async function readCredentials(): Promise<ServiceAccount> {
  if (credentialsCache) return credentialsCache;

  const rawJson = process.env.GOOGLE_SERVICE_ACCOUNT_JSON?.trim();
  let raw: string;

  if (rawJson) {
    raw = rawJson;
  } else {
    const configuredPath = process.env.GOOGLE_APPLICATION_CREDENTIALS?.trim();
    if (!configuredPath) {
      throw new Error(
        "Google Translation credentials are missing. Set GOOGLE_SERVICE_ACCOUNT_JSON or GOOGLE_APPLICATION_CREDENTIALS."
      );
    }

    const absolutePath = path.isAbsolute(configuredPath)
      ? configuredPath
      : path.resolve(process.cwd(), configuredPath);
    raw = await readFile(absolutePath, "utf8");
  }

  let parsed: ServiceAccount;
  try {
    parsed = JSON.parse(raw) as ServiceAccount;
  } catch {
    throw new Error("Google Service Account credentials are not valid JSON.");
  }

  if (
    !parsed.client_email ||
    !parsed.private_key ||
    !parsed.project_id ||
    !parsed.private_key.includes("PRIVATE KEY")
  ) {
    throw new Error(
      "Google Service Account JSON must contain client_email, private_key and project_id."
    );
  }

  credentialsCache = parsed;
  return parsed;
}

async function getAccessToken(account: ServiceAccount): Promise<string> {
  if (tokenCache && tokenCache.expiresAt > Date.now() + 60_000) {
    return tokenCache.accessToken;
  }

  const now = Math.floor(Date.now() / 1000);
  const header = base64Url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claim = base64Url(
    JSON.stringify({
      iss: account.client_email,
      scope: "https://www.googleapis.com/auth/cloud-translation",
      aud: account.token_uri || "https://oauth2.googleapis.com/token",
      iat: now,
      exp: now + 3600,
    })
  );
  const unsignedToken = header + "." + claim;
  const signer = createSign("RSA-SHA256");
  signer.update(unsignedToken);
  signer.end();
  const assertion = unsignedToken + "." + signer.sign(account.private_key, "base64url");

  const tokenUrl = account.token_uri || "https://oauth2.googleapis.com/token";
  const response = await fetch(tokenUrl, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion,
    }),
    cache: "no-store",
  });

  if (!response.ok) {
    const details = await response.text();
    throw new Error(
      "Google authentication failed (" + response.status + "): " + details.slice(0, 500)
    );
  }

  const data = (await response.json()) as {
    access_token?: string;
    expires_in?: number;
  };

  if (!data.access_token) {
    throw new Error("Google authentication response did not include an access token.");
  }

  tokenCache = {
    accessToken: data.access_token,
    expiresAt: Date.now() + (data.expires_in || 3600) * 1000,
  };

  return tokenCache.accessToken;
}

export type GoogleTranslationOptions = {
  sourceLanguage?: string;
  targetLanguage: string;
  mimeType?: "text/plain" | "text/html";
};

export async function translateTexts(
  texts: string[],
  options: GoogleTranslationOptions
): Promise<string[]> {
  if (!Array.isArray(texts) || texts.length === 0) return [];
  if (texts.length > 100) {
    throw new Error("A maximum of 100 text segments can be translated per request.");
  }

  const cleaned = texts.map((text) => {
    if (typeof text !== "string") {
      throw new Error("Every translation input must be a string.");
    }
    if (text.length > 30_000) {
      throw new Error("A text segment exceeds the 30,000-character limit.");
    }
    return text;
  });

  const account = await readCredentials();
  const accessToken = await getAccessToken(account);
  const endpoint =
    "https://translation.googleapis.com/v3/projects/" +
    encodeURIComponent(account.project_id) +
    "/locations/global:translateText";

  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      Authorization: "Bearer " + accessToken,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      contents: cleaned,
      targetLanguageCode: options.targetLanguage,
      ...(options.sourceLanguage
        ? { sourceLanguageCode: options.sourceLanguage }
        : {}),
      mimeType: options.mimeType || "text/plain",
    }),
    cache: "no-store",
  });

  if (!response.ok) {
    const details = await response.text();
    throw new Error(
      "Google Translation failed (" + response.status + "): " + details.slice(0, 700)
    );
  }

  const data = (await response.json()) as {
    translations?: Array<{ translatedText?: string }>;
  };
  const translations = data.translations || [];

  if (translations.length !== cleaned.length) {
    throw new Error("Google Translation returned an unexpected number of results.");
  }

  return translations.map((item) => item.translatedText || "");
}

export async function translateText(
  text: string,
  options: GoogleTranslationOptions
): Promise<string> {
  const [translated] = await translateTexts([text], options);
  return translated ?? "";
}
