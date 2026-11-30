"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { openChetan } from "@/components/layout/ChetanLauncher";

/**
 * A link that opens Chetan with a prompt when the assistant widget is configured, and otherwise
 * follows its href (the non-AI fallback).
 */
export function ChetanLink({ prompt, onClick, ...rest }: ComponentProps<typeof Link> & { prompt: string }) {
  return (
    <Link
      {...rest}
      onClick={(e) => {
        onClick?.(e);
        if (!e.defaultPrevented && openChetan(prompt)) e.preventDefault();
      }}
    />
  );
}
