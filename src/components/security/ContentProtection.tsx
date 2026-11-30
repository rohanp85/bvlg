"use client";

import { useEffect } from "react";

export default function ContentProtection() {
  useEffect(() => {
    const handleContextMenu = (event: MouseEvent) => {
      event.preventDefault();
    };

    const handleCopy = (event: ClipboardEvent) => {
      event.preventDefault();
    };

    const handleCut = (event: ClipboardEvent) => {
      event.preventDefault();
    };

    const handleDragStart = (event: DragEvent) => {
      const target = event.target;

      if (
        target instanceof HTMLImageElement ||
        target instanceof HTMLVideoElement ||
        target instanceof HTMLCanvasElement
      ) {
        event.preventDefault();
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
     const key = (event.key ?? "").toLowerCase();
      const modifier = event.ctrlKey || event.metaKey;

      const blockedShortcut =
        (modifier && ["c", "x", "s", "u", "p"].includes(key)) ||
        (modifier && event.shiftKey && ["i", "j", "c"].includes(key)) ||
        key === "printscreen";

      if (blockedShortcut) {
        event.preventDefault();
      }
    };

    document.addEventListener("contextmenu", handleContextMenu);
    document.addEventListener("copy", handleCopy);
    document.addEventListener("cut", handleCut);
    document.addEventListener("dragstart", handleDragStart);
    document.addEventListener("keydown", handleKeyDown, true);

    return () => {
      document.removeEventListener("contextmenu", handleContextMenu);
      document.removeEventListener("copy", handleCopy);
      document.removeEventListener("cut", handleCut);
      document.removeEventListener("dragstart", handleDragStart);
      document.removeEventListener("keydown", handleKeyDown, true);
    };
  }, []);

  return null;
}
