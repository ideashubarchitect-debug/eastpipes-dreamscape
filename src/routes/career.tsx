import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { GraduationCap, HeartPulse, ShieldCheck, Users, Upload, Send } from "lucide-react";
import { InfoPage, Section, Prose } from "@/components/site/InfoPage";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import hero from "@/assets/welding-sparks.jpg";
import { useCms } from "@/hooks/use-cms";
import { career } from "@/lib/cms/schemas/company";

const benefitIcons = [GraduationCap, ShieldCheck, Users, HeartPulse];

const field =
  "w-full rounded-lg border border-input bg-background px-4 py-3 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20";
const label = "mb-1.5 block text-sm font-medium text-foreground";

export const Route = createFileRoute("/career")({
  head: () => ({
    meta: [
      { title: "Careers — East Pipes" },
      {
        name: "description",
        content:
          "Build your career at East Pipes — join one of the region's leading HSAW pipe manufacturers. Apply through our job application form.",
      },
    ],
  }),
  component: Career,
});

function Career() {
  const [sent, setSent] = useState(false);
  const c = useCms(career);

  return (
    <InfoPage
      image={hero}
      eyebrow={c.s("hero_eyebrow")}
      title="Build your career with us"
      sub="Our people are our greatest asset. Join a team engineering the arteries of the Kingdom's growth."
    >
      <Section>
        <Prose paragraphs={[c.s("intro")]} />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {c.rows("benefits").map((b, i) => {
            const Icon = benefitIcons[i % benefitIcons.length];
            return (
              <Reveal key={`${b.t}-${i}`} delay={((i % 4) + 1) as 1 | 2 | 3 | 4}>
                <div className="h-full rounded-2xl border border-border bg-card p-7">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand/10 text-brand">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-semibold text-foreground">{b.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{b.d}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Section>

      {/* Job Application Form */}
      <Section tone="muted">
        <SectionHeading
          eyebrow={c.s("form_eyebrow")}
          title={c.s("form_title")}
          intro={c.s("form_intro")}
        />

        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
          className="mt-12 rounded-2xl border border-border bg-card p-6 md:p-10"
        >
          {/* Personal details */}
          <h3 className="text-lg font-semibold text-foreground">{c.s("h_personal")}</h3>
          <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            <div>
              <label className={label} htmlFor="firstName">
                {c.s("l_first_name")}
              </label>
              <input id="firstName" name="firstName" required className={field} />
            </div>
            <div>
              <label className={label} htmlFor="fatherName">
                {c.s("l_father_name")}
              </label>
              <input id="fatherName" name="fatherName" required className={field} />
            </div>
            <div>
              <label className={label} htmlFor="lastName">
                {c.s("l_last_name")}
              </label>
              <input id="lastName" name="lastName" required className={field} />
            </div>
            <div>
              <label className={label} htmlFor="dob">
                {c.s("l_dob")}
              </label>
              <input id="dob" name="dob" type="date" required className={field} />
            </div>
            <div>
              <label className={label} htmlFor="nationality">
                {c.s("l_nationality")}
              </label>
              <select
                id="nationality"
                name="nationality"
                required
                defaultValue=""
                className={field}
              >
                <option value="" disabled>
                  {c.s("p_nationality")}
                </option>
                {c.rows("nationalities").map((n, i) => (
                  <option key={`${n.text}-${i}`} value={n.text}>
                    {n.text}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={label} htmlFor="gender">
                {c.s("l_gender")}
              </label>
              <select id="gender" name="gender" required defaultValue="" className={field}>
                <option value="" disabled>
                  {c.s("p_gender")}
                </option>
                <option value="Male">{c.s("o_male")}</option>
                <option value="Female">{c.s("o_female")}</option>
              </select>
            </div>
            <div>
              <label className={label} htmlFor="phone">
                {c.s("l_phone")}
              </label>
              <input id="phone" name="phone" type="tel" required className={field} />
            </div>
            <div>
              <label className={label} htmlFor="email">
                {c.s("l_email")}
              </label>
              <input id="email" name="email" type="email" required className={field} />
            </div>
            <div>
              <label className={label} htmlFor="location">
                {c.s("l_location")}
              </label>
              <input id="location" name="location" required className={field} />
            </div>
          </div>

          {/* Education */}
          <h3 className="mt-10 text-lg font-semibold text-foreground">{c.s("h_education")}</h3>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <div>
              <label className={label} htmlFor="qualification">
                {c.s("l_qualification")}
              </label>
              <select
                id="qualification"
                name="qualification"
                required
                defaultValue=""
                className={field}
              >
                <option value="" disabled>
                  {c.s("p_qualification")}
                </option>
                {c.rows("qualifications").map((q, i) => (
                  <option key={`${q.text}-${i}`} value={q.text}>
                    {q.text}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={label} htmlFor="university">
                {c.s("l_university")}
              </label>
              <input id="university" name="university" className={field} />
            </div>
            <div>
              <label className={label} htmlFor="major">
                {c.s("l_major")}
              </label>
              <input id="major" name="major" className={field} />
            </div>
            <div>
              <label className={label} htmlFor="gradYear">
                {c.s("l_grad_year")}
              </label>
              <input
                id="gradYear"
                name="gradYear"
                type="number"
                min={1950}
                max={2100}
                className={field}
              />
            </div>
          </div>

          {/* Employment history */}
          <h3 className="mt-10 text-lg font-semibold text-foreground">{c.s("h_employment")}</h3>
          <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            <div>
              <label className={label} htmlFor="company">
                {c.s("l_company")}
              </label>
              <input id="company" name="company" className={field} />
            </div>
            <div>
              <label className={label} htmlFor="jobTitle">
                {c.s("l_job_title")}
              </label>
              <input id="jobTitle" name="jobTitle" className={field} />
            </div>
            <div>
              <label className={label} htmlFor="experience">
                {c.s("l_experience")}
              </label>
              <input id="experience" name="experience" type="number" min={0} className={field} />
            </div>
            <div>
              <label className={label} htmlFor="notice">
                {c.s("l_notice")}
              </label>
              <input id="notice" name="notice" className={field} />
            </div>
            <div>
              <label className={label} htmlFor="salary">
                {c.s("l_salary")} <span className="text-muted-foreground">{c.s("l_optional")}</span>
              </label>
              <input id="salary" name="salary" className={field} />
            </div>
          </div>

          {/* CV upload */}
          <h3 className="mt-10 text-lg font-semibold text-foreground">{c.s("h_cv")}</h3>
          <label
            htmlFor="cv"
            className="mt-4 flex cursor-pointer items-center gap-3 rounded-lg border border-dashed border-input bg-background px-4 py-6 text-sm text-muted-foreground transition hover:border-brand"
          >
            <Upload className="h-5 w-5 text-brand" />
            <span>{c.s("cv_text")}</span>
            <input
              id="cv"
              name="cv"
              type="file"
              accept=".pdf,.doc,.docx"
              required
              className="sr-only"
            />
          </label>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-medium text-brand-foreground transition hover:bg-brand/90"
            >
              {sent ? c.s("submitted") : c.s("submit")}
              <Send className="h-4 w-4" />
            </button>
            {sent && (
              <p className="text-sm text-muted-foreground">{c.s("submitted_note")}</p>
            )}
          </div>
        </form>
      </Section>
    </InfoPage>
  );
}
