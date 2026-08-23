import Link from "next/link";
import { getOperatorLineGroups } from "@/lib/data";

export default function Home() {
  const operatorGroups = getOperatorLineGroups();
  const hasAnyLine = operatorGroups.some((group) => group.lines.length > 0);

  return (
    <div className="flex flex-1 flex-col items-center bg-zinc-50 px-6 py-16 dark:bg-black">
      <h1 className="mb-10 text-2xl font-bold text-zinc-900 dark:text-zinc-50">
        路線選択
      </h1>

      {!hasAnyLine ? (
        <p className="text-zinc-600 dark:text-zinc-400">
          路線データがありません。
        </p>
      ) : (
        <div className="flex w-full max-w-md flex-col gap-10">
          {operatorGroups.map((group) => (
            <div key={group.operatorId} className="flex flex-col gap-4">
              <h2 className="text-base font-semibold text-zinc-700 dark:text-zinc-300">
                {group.operatorName}
              </h2>
              <div className="flex flex-col gap-4">
                {group.lines.map((line) => (
                  <Link
                    key={line.slug}
                    href={`/line/${encodeURIComponent(group.operatorId)}/${encodeURIComponent(line.slug)}`}
                    className="flex items-center justify-center rounded-lg border border-zinc-300 bg-white px-6 py-4 text-lg font-medium text-zinc-900 shadow-sm transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50 dark:hover:bg-zinc-800"
                  >
                    {line.lineName}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
