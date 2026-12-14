"use client";

import type { Source } from "@/lib/types";
import { createContext, useCallback, useContext, useEffect, useState } from "react";

export interface PlatformPopupData {
  stationName: string;
  platformNum: string;
  statusText: string;
  iconSrc: string | null;
  iconAlt: string;
  comments: string;
  sources: Source[];
}

interface PlatformPopupContextValue {
  open: (data: PlatformPopupData) => void;
}

const PlatformPopupContext = createContext<PlatformPopupContextValue | null>(null);

export function usePlatformPopup(): PlatformPopupContextValue {
  const ctx = useContext(PlatformPopupContext);
  if (!ctx) {
    throw new Error("usePlatformPopup must be used within a PlatformPopupProvider");
  }
  return ctx;
}

const ICON_SIZE = 28;

export default function PlatformPopupProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [data, setData] = useState<PlatformPopupData | null>(null);

  const open = useCallback((next: PlatformPopupData) => setData(next), []);
  const close = useCallback(() => setData(null), []);

  useEffect(() => {
    if (!data) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [data, close]);

  return (
    <PlatformPopupContext.Provider value={{ open }}>
      {children}
      {data && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40"
          onClick={close}
        >
          <div
            className="min-w-64 max-w-md rounded-lg border border-zinc-300 bg-white p-4 shadow-lg dark:border-zinc-700 dark:bg-zinc-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between gap-4">
              <h2 className="text-base font-bold text-zinc-900 dark:text-zinc-50">
                {data.stationName} - {data.platformNum}番線
              </h2>
              <button
                type="button"
                onClick={close}
                aria-label="閉じる"
                className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded text-zinc-500 hover:bg-zinc-200 dark:text-zinc-400 dark:hover:bg-zinc-700"
              >
                ×
              </button>
            </div>
            <div className="flex items-center gap-2">
              <span
                className="flex flex-shrink-0 items-center justify-center"
                style={{ width: ICON_SIZE, height: ICON_SIZE }}
              >
                {data.iconSrc && (
                  <img
                    src={data.iconSrc}
                    alt={data.iconAlt}
                    width={ICON_SIZE}
                    height={ICON_SIZE}
                    style={{ width: ICON_SIZE, height: ICON_SIZE }}
                  />
                )}
              </span>
              <span className="text-sm font-medium text-zinc-900 dark:text-zinc-50">
                {data.statusText}
              </span>
            </div>
            {data.comments && (
              <p className="mt-3 whitespace-pre-wrap text-sm text-zinc-700 dark:text-zinc-300">
                {data.comments}
              </p>
            )}
            {data.sources.length > 0 && (
              <div className="mt-3 border-t border-zinc-200 pt-2 dark:border-zinc-700">
                <h3 className="mb-1 text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                  出典(駅全体)
                </h3>
                <ul className="flex max-h-48 list-disc flex-col gap-1 overflow-y-auto pl-4">
                  {data.sources.map((source, i) => (
                    <li key={`${source.url}-${i}`} className="text-xs">
                      <a
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="break-all text-blue-700 underline hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300"
                      >
                        {source.title || source.url}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}
    </PlatformPopupContext.Provider>
  );
}
