"use client";

import React from "react";
import type { CodeLine, TokenKind } from "./types";

const SYNTAX_CLASSES: Record<TokenKind, string> = {
  keyword: "text-[#0284c7] font-semibold",
  component: "text-[#0f766e] font-semibold",
  prop: "text-[#6366f1]",
  string: "text-[#0369a1]",
  punctuation: "text-slate-400",
  identifier: "text-slate-800",
  comment: "text-slate-400 italic",
};

interface SyntaxCodeBlockProps {
  lines: readonly CodeLine[];
  /** Global character offset where this module starts */
  charStartOffset: number;
  /** Current total typed character count across all modules */
  typedCharCount: number;
  /** 0..1 controls how strongly syntax colors illuminate vs monochrome slate */
  syntaxHighlight: number;
  /** Optional 1-based line number to subtly illuminate */
  highlightedLine?: number | null;
  /** Whether to show the blinking cursor at the end of currently typed text */
  showCursor?: boolean;
  /** Compact mode for smaller viewports */
  compact?: boolean;
}

function computeLineEntries(
  lines: readonly CodeLine[],
  charStartOffset: number
) {
  let acc = charStartOffset;
  const lineEntries = [];
  for (const line of lines) {
    const lineStart = acc;
    let tokAcc = 0;
    const tokenSlices = [];
    for (const token of line.tokens) {
      tokenSlices.push({ token, tokStart: tokAcc });
      tokAcc += token.text.length;
    }
    const lineLength = tokAcc;
    const lineEnd = lineStart + lineLength;
    acc = lineEnd;
    lineEntries.push({ line, lineStart, lineEnd, lineLength, tokenSlices });
  }
  return { lineEntries, blockEndOffset: acc };
}

export function SyntaxCodeBlock({
  lines,
  charStartOffset,
  typedCharCount,
  syntaxHighlight,
  highlightedLine = null,
  showCursor = true,
  compact = false,
}: SyntaxCodeBlockProps) {
  const { lineEntries, blockEndOffset } = React.useMemo(
    () => computeLineEntries(lines, charStartOffset),
    [lines, charStartOffset]
  );

  const cursorInThisBlock =
    showCursor &&
    typedCharCount >= charStartOffset &&
    typedCharCount <= blockEndOffset;

  return (
    <div
      className={`font-mono ${
        compact
          ? "text-[10px] sm:text-[11px] leading-[1.55]"
          : "text-[11px] sm:text-[12.5px] leading-[1.65]"
      } text-left select-none`}
    >
      {lineEntries.map(
        ({ line, lineStart, lineEnd, lineLength, tokenSlices }) => {
          // How many characters of this line are visible
          const visibleInLine = Math.max(
            0,
            Math.min(lineLength, typedCharCount - lineStart)
          );
          const isLineStarted = typedCharCount >= lineStart;
          const isCursorAtLineEnd =
            cursorInThisBlock &&
            typedCharCount >= lineStart &&
            typedCharCount <= lineEnd &&
            (typedCharCount < lineEnd || line === lines[lines.length - 1]);

          const isIlluminated = highlightedLine === line.lineNumber;

          if (!isLineStarted && typedCharCount > 0) {
            return (
              <div
                key={line.lineNumber}
                className="flex items-start gap-3 px-2 py-0.5 rounded opacity-20"
              >
                <span className="w-4 text-right text-[10px] text-slate-300 shrink-0 select-none">
                  {line.lineNumber}
                </span>
                <span className="h-4" />
              </div>
            );
          }

          return (
            <div
              key={line.lineNumber}
              className={`flex items-start gap-2.5 sm:gap-3 px-2 py-0.5 rounded-md transition-colors duration-200 ${
                isIlluminated
                  ? "bg-[#00A4FD]/10 shadow-[inset_2px_0_0_#00A4FD]"
                  : ""
              }`}
            >
              <span
                className={`w-4 text-right text-[10px] shrink-0 select-none pt-[1px] ${
                  isIlluminated
                    ? "text-[#0284c7] font-semibold"
                    : "text-slate-400"
                }`}
              >
                {line.lineNumber}
              </span>

              <code className="whitespace-pre-wrap break-words flex-1">
                {tokenSlices.map(({ token, tokStart }, idx) => {
                  const tokVisibleLen = Math.max(
                    0,
                    Math.min(token.text.length, visibleInLine - tokStart)
                  );

                  if (tokVisibleLen <= 0) return null;
                  const slice = token.text.slice(0, tokVisibleLen);
                  const colorClass =
                    syntaxHighlight > 0.35
                      ? SYNTAX_CLASSES[token.kind]
                      : "text-slate-700";

                  return (
                    <span
                      key={idx}
                      className={`${colorClass} transition-colors duration-300`}
                    >
                      {slice}
                    </span>
                  );
                })}

                {isCursorAtLineEnd && (
                  <span
                    aria-hidden="true"
                    className="inline-block w-[2px] h-[1.1em] bg-[#00A4FD] align-middle ml-0.5 animate-pulse shadow-[0_0_8px_rgba(0,164,253,0.75)]"
                  />
                )}
              </code>
            </div>
          );
        }
      )}
    </div>
  );
}
