"use client";
// Minimal promise-based confirm using native dialog for reliability.
export function confirmDialog(message: string): Promise<boolean> {
  return Promise.resolve(window.confirm(message));
}
