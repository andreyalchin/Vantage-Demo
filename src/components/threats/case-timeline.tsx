import { formatDate } from "@/lib/format";

interface TimelineEntry {
  label: string;
  date?: string;
  description: string;
}

export function CaseTimeline({ entries }: { entries: TimelineEntry[] }) {
  const present = entries.filter((e): e is TimelineEntry & { date: string } => Boolean(e.date));

  return (
    <ol className="flex flex-col gap-5">
      {present.map((entry, index) => (
        <li key={entry.label} className="relative flex gap-4 pl-1">
          <div className="flex flex-col items-center">
            <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand" />
            {index < present.length - 1 && (
              <span className="mt-1.5 w-px flex-1 bg-border-strong" />
            )}
          </div>
          <div className="pb-1">
            <p className="text-sm text-ink">{entry.label}</p>
            <p className="font-mono text-xs text-ink-tertiary">{formatDate(entry.date)}</p>
            <p className="mt-1 text-xs text-ink-tertiary">{entry.description}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
