"use client";

import { useState } from "react";

type CopyWorkspaceLinkProps = {
  workspaceId: string;
};

// Builds a link like https://site.com/dashboard?workspace=abc123.
// Opening it on another device switches that browser to this workspace
// (lib/workspace.ts reads the ?workspace= part), so your trips follow you.
export function workspaceLink(origin: string, workspaceId: string): string {
  return `${origin}/dashboard?workspace=${encodeURIComponent(workspaceId)}`;
}

export default function CopyWorkspaceLink({ workspaceId }: CopyWorkspaceLinkProps) {
  const [copied, setCopied] = useState(false);
  // If the browser won't let us copy, we show the link so it can be copied by hand.
  const [showLink, setShowLink] = useState(false);

  const link = workspaceLink(window.location.origin, workspaceId);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setShowLink(true);
    }
  }

  return (
    <div>
      <button
        type="button"
        onClick={handleCopy}
        className="rounded-full border border-purple-200 bg-white px-4 py-2 font-semibold text-purple-700 transition hover:bg-purple-50"
      >
        {copied ? "Link copied!" : "Copy my workspace link"}
      </button>
      {showLink && (
        <input
          readOnly
          aria-label="Your workspace link"
          value={link}
          onFocus={(event) => event.target.select()}
          className="mt-2 block w-full rounded-lg border border-purple-200 bg-white px-3 py-1.5 text-purple-900"
        />
      )}
    </div>
  );
}
