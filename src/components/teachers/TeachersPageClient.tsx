"use client";

import PageHead from "@/components/PageHead";
import { Section, HighlightLast } from "@/components/ui/section";
import { TeacherCard, type CardTone } from "@/components/cards";
import LeadButton from "@/components/LeadButton";
import { teachers } from "@/data/teachers";
import { cityById } from "@/data/branches";
import { useBranches } from "@/components/SiteContentProvider";
import { teacherPhoto } from "@/utils/teacher";
import { useI18n } from "@/i18n/I18nProvider";

const TONES: CardTone[] = ["sun", "sky", "green", "coral", "lilac"];

export default function TeachersPageClient() {
  const { t, locale } = useI18n();
  const branches = useBranches();

  return (
    <>
      <PageHead
        eyebrow={t("teachers.badge")}
        title={<HighlightLast text={t("teachers.title")} color="sky" />}
        subtitle={t("teachers.subtitle")}
      />
      <Section className="pt-0">
        <div className="kit-grid-4">
          {teachers.map((tc, i) => {
            const city = cityById(branches, tc.branch, locale);
            return (
              <TeacherCard
                key={tc.slug}
                name={tc.name}
                photo={teacherPhoto(tc.slug)}
                role={[tc.degree, city && `${city}${locale === "uz" ? " filiali" : ""}`].filter(Boolean).join(" · ")}
                featured={tc.slug === "herr-jamsher"}
                featuredLabel={t("teachers.featured")}
                tone={TONES[i % TONES.length]}
              />
            );
          })}
        </div>
      </Section>
      <Section tone="sun" inset className="py-[clamp(40px,6vw,72px)]">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div className="flex flex-col gap-2">
            <h2 className="text-[length:var(--fs-h2)] leading-[1.05] font-semibold tracking-[-0.035em]">{t("teachers.meetTeacher")}</h2>
            <p className="text-ink-2">{t("teachers.consultationSubtitle")}</p>
          </div>
          <LeadButton size="lg" source="O'qituvchilar">
            {t("teachers.consultation")}
          </LeadButton>
        </div>
      </Section>
    </>
  );
}
