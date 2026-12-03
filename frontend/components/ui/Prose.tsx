import type { ReactNode } from "react";

/**
 * Editorial typography container for sanitised blog articles and legal documents.
 */
export function Prose({
  html,
  children,
  className = "",
}: {
  html?: string;
  children?: ReactNode;
  className?: string;
}) {
  const classes = `measure text-ink [&_h2]:font-display [&_h2]:mt-10 [&_h2]:mb-3 [&_h2]:text-[1.625rem] [&_h2]:font-medium [&_h2]:leading-tight [&_h3]:font-display [&_h3]:mt-7 [&_h3]:mb-2 [&_h3]:text-[1.25rem] [&_h3]:font-medium [&_p]:mb-5 [&_p]:leading-[1.7] [&_ul]:mb-5 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6 [&_ol]:mb-5 [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-6 [&_blockquote]:my-6 [&_blockquote]:border-l-2 [&_blockquote]:border-brass [&_blockquote]:pl-5 [&_blockquote]:italic [&_blockquote]:text-ink-soft [&_a]:border-b [&_a]:border-brass [&_a]:text-ink [&_a:hover]:text-ink-soft [&_img]:my-6 [&_img]:w-full [&_img]:rounded-[2px] [&_img]:border [&_img]:border-rule ${className}`;

  if (html !== undefined) {
    return <div className={classes} dangerouslySetInnerHTML={{ __html: html }} />;
  }

  return <div className={classes}>{children}</div>;
}
