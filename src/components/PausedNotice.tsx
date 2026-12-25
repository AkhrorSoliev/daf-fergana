"use client";

import type { Branch } from "@/data/branches";
import { useI18n } from "@/i18n/I18nProvider";

/** «This branch is temporarily closed»; renders nothing for an open branch. */
export function PausedNotice({ branch }: { branch?: Branch }) {
  const { t } = useI18n();
  if (!branch?.paused) return null;
  return (
    <p role="status" className="rounded-2xl bg-sun-100 px-4 py-3 text-sm font-medium text-sun-ink">
      {t("branches.pausedNotice")}
    </p>
  );
}
