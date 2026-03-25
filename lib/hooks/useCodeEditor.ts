"use client";

import { useRef, useCallback } from "react";

export function useCodeEditor(code: string, setCode: (v: string) => void) {
  const textRef = useRef<HTMLTextAreaElement>(null);

  const insertAt = useCallback((text: string) => {
    const el = textRef.current;
    if (!el) return;
    const a = el.selectionStart;
    const b = el.selectionEnd;
    const next = code.slice(0, a) + text + code.slice(b);
    setCode(next);
    const pos = a + text.length;
    requestAnimationFrame(() => {
      el.selectionStart = el.selectionEnd = pos;
      el.focus();
    });
  }, [code, setCode]);

  const backspace = useCallback(() => {
    const el = textRef.current;
    if (!el) return;
    const a = el.selectionStart;
    if (a > 0) {
      setCode(code.slice(0, a - 1) + code.slice(a));
      requestAnimationFrame(() => {
        el.selectionStart = el.selectionEnd = a - 1;
        el.focus();
      });
    }
  }, [code, setCode]);

  const focusEditor = useCallback(() => {
    requestAnimationFrame(() => textRef.current?.focus());
  }, []);

  return { textRef, insertAt, backspace, focusEditor };
}
