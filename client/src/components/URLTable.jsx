import { useState } from "react";
import { Copy, Check, ExternalLink, Trash2, Link2Off } from "lucide-react";
import Badge from "./ui/Badge";
import Button from "./ui/Button";
import { formatDate } from "../lib/utils";

function CopyableShortUrl({ shortUrl }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      onClick={() => {
        navigator.clipboard.writeText(shortUrl);
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      }}
      className="group flex items-center gap-1.5 font-mono text-sm text-brand-indigo dark:text-indigo-300"
    >
      {shortUrl.replace(/^https?:\/\//, "")}
      {copied ? (
        <Check className="h-3.5 w-3.5 text-success" />
      ) : (
        <Copy className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-60" />
      )}
    </button>
  );
}

export default function URLTable({ urls, onDelete }) {
  if (urls.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 rounded-xl2 border border-dashed border-border-light dark:border-border-dark py-16 text-center">
        <Link2Off className="h-8 w-8 text-muted-light dark:text-muted-dark" />
        <p className="font-medium">No links match your search</p>
        <p className="text-sm text-muted-light dark:text-muted-dark">
          Try a different keyword, or shorten a new link above.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl2 border border-border-light dark:border-border-dark">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-border-light dark:border-border-dark bg-black/[0.02] dark:bg-white/[0.03] text-xs uppercase tracking-wide text-muted-light dark:text-muted-dark">
            <tr>
              <th className="px-5 py-3 font-medium">Original URL</th>
              <th className="px-5 py-3 font-medium">Short URL</th>
              <th className="px-5 py-3 font-medium">Clicks</th>
              <th className="px-5 py-3 font-medium">Created</th>
              <th className="px-5 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-light dark:divide-border-dark">
            {urls.map((u) => (
              <tr
                key={u.shortId}
                className="transition-colors hover:bg-black/[0.02] dark:hover:bg-white/[0.03]"
              >
                <td className="max-w-[220px] truncate px-5 py-3.5 text-muted-light dark:text-muted-dark">
                  {u.redirectURL}
                </td>
                <td className="px-5 py-3.5">
                  <CopyableShortUrl shortUrl={u.shortUrl} />
                </td>
                <td className="px-5 py-3.5">
                  <Badge variant={u.clicks > 0 ? "success" : "muted"}>
                    {u.clicks} {u.clicks === 1 ? "click" : "clicks"}
                  </Badge>
                </td>
                <td className="px-5 py-3.5 text-muted-light dark:text-muted-dark">
                  {formatDate(u.createdAt)}
                </td>
                <td className="px-5 py-3.5">
                  <div className="flex justify-end gap-1">
                    <Button
                      as="a"
                      href={u.shortUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="ghost"
                      size="icon"
                      aria-label="Visit link"
                    >
                      <ExternalLink className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label="Delete link"
                      onClick={() => onDelete(u.shortId)}
                      className="hover:text-danger"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
