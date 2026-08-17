import Image from "next/image";
import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/shared/brand-icons";

const GITHUB_REPO_URL = "https://github.com/andreyalchin/Vantage-Demo";

export function CreatorCard() {
  return (
    <div className="rounded-lg border border-border bg-surface-raised p-3">
      <div className="flex items-center gap-2.5">
        <Image
          src="/andrey-portrait.png"
          alt="Andrey Alchin"
          width={40}
          height={40}
          className="h-10 w-10 shrink-0 rounded-full border border-border-strong object-cover"
        />
        <div className="min-w-0 leading-tight">
          <p className="truncate text-sm font-medium text-ink">Andrey Alchin</p>
          <p className="truncate text-xs text-ink-tertiary">Prototype built by</p>
        </div>
      </div>

      <div className="mt-2.5 flex items-center gap-3 border-t border-border-subtle pt-2.5">
        <a
          href="mailto:andrey.alchin@gmail.com"
          title="Email — andrey.alchin@gmail.com"
          className="text-ink-tertiary transition-colors hover:text-brand"
        >
          <Mail size={15} />
        </a>
        <a
          href="https://www.linkedin.com/in/aalchin"
          target="_blank"
          rel="noopener noreferrer"
          title="LinkedIn — /in/aalchin"
          className="text-ink-tertiary transition-colors hover:text-brand"
        >
          <LinkedinIcon size={15} />
        </a>
        {GITHUB_REPO_URL ? (
          <a
            href={GITHUB_REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            title="View source on GitHub"
            className="text-ink-tertiary transition-colors hover:text-brand"
          >
            <GithubIcon size={15} />
          </a>
        ) : (
          <span title="GitHub link coming soon" className="cursor-default text-ink-muted">
            <GithubIcon size={15} />
          </span>
        )}
      </div>
    </div>
  );
}
