"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

/** Shares the age selector's choice with the journey (dev notes: selecting an age highlights the step). */
const Ctx = createContext<{ age: string | null; setAge: (id: string) => void }>({ age: null, setAge: () => {} });

export function AgeProvider({ initial, children }: { initial: string | null; children: ReactNode }) {
  const [age, setAge] = useState<string | null>(initial);
  return <Ctx.Provider value={{ age, setAge }}>{children}</Ctx.Provider>;
}

export const useAge = () => useContext(Ctx);
