"use client";

import { useEffect, useState } from "react";
import { Dialog } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { NativeSelect } from "@/components/ui/native-select";
import { useToast } from "@/components/ui/toast";
import { formatUzbekPhone, PHONE_PREFIX, PHONE_PATTERN } from "@/utils/phone";
import { useI18n } from "@/i18n/I18nProvider";
import { branchCity } from "@/data/branches";
import { useBranches } from "@/components/SiteContentProvider";
import { PausedNotice } from "@/components/PausedNotice";

type LeadModalProps = {
  open: boolean;
  onClose: () => void;
  source: string;
  subtitle?: string;
  redirectUrlAfterSuccess?: string;
  defaultBranch?: string;
};

export function LeadModal({
  open,
  onClose,
  source,
  subtitle,
  redirectUrlAfterSuccess,
  defaultBranch,
}: LeadModalProps) {
  const { t, locale } = useI18n();
  const branches = useBranches();
  const toast = useToast();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [branch, setBranch] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setError(null);
      setSubmitting(false);
      // A general button names no branch: never keep the one picked last time.
      setBranch(defaultBranch ?? "");
    }
  }, [open, defaultBranch]);

  // A branch id the current list does not have shows as "no selection".
  const selected = branches.find((b) => b.id === branch);
  const branchId = selected?.id ?? "";
  const paused = selected?.paused;
  const valid =
    !paused && firstName.trim() && lastName.trim() && PHONE_PATTERN.test(phone) && branchId;

  const handleSubmit = async () => {
    if (!valid) {
      setError(t("leadModal.validationError"));
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      const resp = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName,
          lastName,
          phone,
          source,
          branch: branchId,
        }),
      });
      if (!resp.ok) {
        const data = await resp.json().catch(() => ({}));
        const msg =
          data?.reason === "unknown_branch"
            ? t("leadModal.branchChanged")
            : data?.reason === "branch_paused"
              ? t("branches.pausedNotice")
              : t("leadModal.submitError");
        setError(msg);
        toast({ tone: "error", title: msg });
        setSubmitting(false);
        return;
      }
      toast({ title: t("leadModal.success") });
      onClose();
      setFirstName("");
      setLastName("");
      setPhone("");
      setBranch("");
      setSubmitting(false);
      if (redirectUrlAfterSuccess)
        window.location.href = redirectUrlAfterSuccess;
    } catch {
      // fetch itself rejected (network): never show the browser's English text.
      const msg = t("leadModal.error");
      setError(msg);
      toast({ tone: "error", title: msg });
      setSubmitting(false);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={t("leadModal.title")}
      subtitle={subtitle ?? t("leadModal.subtitle")}
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit();
        }}
        className="flex flex-col gap-3.5"
      >
        {!paused && (
          <>
            <Input
              label={t("leadModal.firstName").replace(/\s*\*$/, "")}
              required
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              placeholder={t("leadModal.firstNamePlaceholder")}
              disabled={submitting}
              autoComplete="given-name"
            />
            <Input
              label={t("leadModal.lastName").replace(/\s*\*$/, "")}
              required
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              placeholder={t("leadModal.lastNamePlaceholder")}
              disabled={submitting}
              autoComplete="family-name"
            />
            <Input
              label={t("leadModal.phone").replace(/\s*\*$/, "")}
              required
              type="tel"
              inputMode="numeric"
              value={phone}
              onChange={(e) => setPhone(formatUzbekPhone(e.target.value))}
              onFocus={() =>
                !phone.startsWith(PHONE_PREFIX) && setPhone(PHONE_PREFIX)
              }
              placeholder="+998 XX XXX XX XX"
              disabled={submitting}
              autoComplete="tel"
              error={error && !valid ? error : undefined}
            />
          </>
        )}
        <NativeSelect
          label={t("consultation.form.branch").replace(/\s*\*$/, "")}
          required
          placeholder={t("consultation.form.branchPlaceholder")}
          value={branchId}
          onChange={(e) => setBranch(e.target.value)}
          options={branches.map((b) => ({
            value: b.id,
            label: b.paused
              ? `${branchCity(b, locale)} (${t("branches.paused").toLowerCase()})`
              : branchCity(b, locale),
          }))}
        />
        <PausedNotice branch={selected} />
        {!paused && (
          <Button
            type="submit"
            variant="accent"
            size="lg"
            className="w-full"
            disabled={submitting || !valid}
          >
            {submitting ? t("leadModal.sending") : t("leadModal.submit")}
          </Button>
        )}
      </form>
    </Dialog>
  );
}
