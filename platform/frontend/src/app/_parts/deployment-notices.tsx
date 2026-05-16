"use client";

import { AlertTriangle, Megaphone } from "lucide-react";
import type { Components } from "react-markdown";
import ReactMarkdown from "react-markdown";

export interface DeploymentNoticesConfig {
  maintenanceModeMessage?: string;
  siteAnnouncementMarkdown?: string;
  siteAnnouncementExpiresAt?: string;
}

export function getMaintenanceModeMessage(
  config: DeploymentNoticesConfig,
): string | null {
  const message = config.maintenanceModeMessage?.trim();
  return message ? message : null;
}

export function getActiveSiteAnnouncement(
  config: DeploymentNoticesConfig,
  now = new Date(),
): string | null {
  const message = config.siteAnnouncementMarkdown?.trim();
  if (!message) return null;

  const expiresAt = config.siteAnnouncementExpiresAt?.trim();
  if (!expiresAt) return message;

  const expiresAtMs = Date.parse(expiresAt);
  if (Number.isNaN(expiresAtMs)) return message;

  return expiresAtMs > now.getTime() ? message : null;
}

const announcementMarkdownComponents: Components = {
  p: ({ children }) => <p className="m-0">{children}</p>,
  a: ({ children, href }) => (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="font-medium underline underline-offset-4 hover:text-primary"
    >
      {children}
    </a>
  ),
};

function DeploymentAnnouncement({
  config,
}: {
  config: DeploymentNoticesConfig;
}) {
  const announcement = getActiveSiteAnnouncement(config);
  if (!announcement) return null;

  return (
    <div className="border-b border-amber-300/70 bg-amber-50 px-4 py-2 text-amber-950 dark:border-amber-500/30 dark:bg-amber-950/35 dark:text-amber-100">
      <div className="mx-auto flex max-w-7xl items-start gap-2 text-sm leading-6">
        <Megaphone className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
        <ReactMarkdown components={announcementMarkdownComponents}>
          {announcement}
        </ReactMarkdown>
      </div>
    </div>
  );
}

export function DeploymentNotices({
  config,
}: {
  config: DeploymentNoticesConfig;
}) {
  return <DeploymentAnnouncement config={config} />;
}

export function MaintenanceMode({ message }: { message: string }) {
  return (
    <main className="flex min-h-screen w-full items-center justify-center bg-background px-6 text-foreground">
      <section
        className="flex w-full max-w-xl flex-col items-center gap-5 text-center"
        aria-live="polite"
      >
        <div className="flex size-12 items-center justify-center rounded-full border border-amber-300 bg-amber-50 text-amber-700 dark:border-amber-500/40 dark:bg-amber-950/40 dark:text-amber-200">
          <AlertTriangle className="size-6" aria-hidden="true" />
        </div>
        <div className="space-y-2">
          <h1 className="text-2xl font-semibold tracking-normal">
            Maintenance in progress
          </h1>
          <p className="text-base leading-7 text-muted-foreground">{message}</p>
        </div>
      </section>
    </main>
  );
}
