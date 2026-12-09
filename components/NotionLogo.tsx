/* eslint-disable @next/next/no-img-element */
/** The official Notion logo (Wikimedia Commons, Notion-logo.svg), for the rule book links. */
export function NotionLogo({ className }: { className?: string }) {
  return <img src="/notion-logo.svg" alt="Notion" width={100} height={100} className={className} />;
}
