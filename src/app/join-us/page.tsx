import type { Metadata } from "next";
import { site } from "@/lib/site";
import { ButtonLink, Label, Photo } from "@/components/ui";
import { PhotoHeader } from "@/components/photo-header";

export const metadata: Metadata = {
  title: "Join Us",
  description: "Careers and the six-month pupillage programme at JR Advocates, Nairobi.",
};

const applicationItems = [
  "A cover letter indicating the position you’re applying for",
  "Current CV highlighting any relevant work experience and extracurricular activities",
  "Certified copies of all academic certificates and transcripts",
  "Your personal statement demonstrating why you believe you are the best candidate for the opportunity at JR Advocates",
];

const pupillageRequirements = [
  "LL.B, 2nd class honours, upper division",
  "B+ or its equivalent in KCSE",
  "Fluent spoken English and Swahili",
  "Letter of admission to the Kenya School of Law",
];

/** What working here is like, drawn from the firm's own culture statement. */
const culturePoints = [
  { title: "Love and Respect", text: "The virtues our team upholds in everything they do." },
  { title: "Mentorship", text: "Our Managing Partner takes a keen interest in mentoring and developing every team member." },
  { title: "Room to Grow", text: "A culture where every individual can reach their potential in their field of expertise." },
];

/** Add open roles here. When the list is empty the page shows a general-application message. */
const openRoles: { title: string; summary: string }[] = [];

export default function JoinPage() {
  return (
    <>
      <PhotoHeader
        crumbs={[{ href: "/", label: "Home" }, { label: "Join Us" }]}
        kicker="Careers and pupillage"
        title="Join Us"
        intro="Our success depends on the success of our team. We are committed to attracting, developing and retaining talented people whose skill, experience and perspective help us serve our clients well."
        image="/images/photos/careers-hero.jpg"
        alt=""
        position="35% center"
      >
        <ButtonLink href={`mailto:${site.email}?subject=Application`} variant="light">
          Email your application
        </ButtonLink>
        <a href="#pupillage" className="ml-3 text-[1.0625rem] underline decoration-white/40 underline-offset-4 hover:decoration-white">
          About pupillage
        </a>
      </PhotoHeader>

      {/* Culture */}
      <section className="section">
        <div className="container-page grid items-center gap-10 md:grid-cols-[1.1fr_1fr] md:gap-16">
          <div>
            <Label>Life at JR Advocates</Label>
            <h2 className="h2">Our Culture</h2>
            <div className="justify-body mt-6 max-w-3xl space-y-4 text-[1.0625rem] sm:text-[1.125rem] leading-relaxed text-body">
              <p>
                Our team comprises well-rounded, innovative people with bright legal minds who uphold the virtues of love and
                respect in all they do.
              </p>
              <p>
                Our Managing Partner has a keen interest in mentoring and developing her team members, with the aim of
                empowering them to reach their full potential. The firm’s culture is one where every individual can grow and
                reach their potential in their field of expertise.
              </p>
            </div>
          </div>
          <Photo
            src="/images/photos/josephine-at-desk.jpg"
            alt="Josephine Righa at work in the JR Advocates office"
            className="aspect-[4/3]"
            sizes="(max-width: 768px) 100vw, 45vw"
          />
        </div>
        <ul className="container-page mt-12 grid gap-5 md:grid-cols-3">
          {culturePoints.map((c, i) => (
            <li key={c.title} className="rounded-2xl border border-line bg-ivory p-6 md:p-7">
              <span className="font-display text-[1.75rem] leading-none font-semibold text-bordeaux">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="h4 mt-4">{c.title}</h3>
              <p className="mt-1.5 text-left text-[1.0625rem] leading-relaxed text-stone">{c.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Open positions */}
      <section className="section bg-sand">
        <div className="container-page grid gap-8 md:grid-cols-[1fr_2fr] md:gap-16">
          <div>
            <Label>Careers</Label>
            <h2 className="h2">Open Positions</h2>
          </div>
          {openRoles.length === 0 ? (
            <div className="flex flex-col gap-6 rounded-2xl border border-[#d6ccc2] bg-white p-6 sm:flex-row sm:items-center sm:justify-between md:p-8">
              <p className="max-w-2xl text-[1.0625rem] sm:text-[1.125rem] leading-relaxed text-body">
                There are no open roles at the moment. You are welcome to send a general application; we keep applications on
                file and will contact you should a suitable opportunity arise.
              </p>
              <ButtonLink href={`mailto:${site.email}?subject=General application`} variant="primary" className="self-start sm:self-auto">
                Apply generally
              </ButtonLink>
            </div>
          ) : (
            <ul className="grid gap-4">
              {openRoles.map((r) => (
                <li key={r.title} className="rounded-2xl border border-[#d6ccc2] bg-white p-6 md:p-8">
                  <p className="h4 text-ink">{r.title}</p>
                  <p className="mt-1.5 text-body">{r.summary}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {/* Pupillage */}
      <section id="pupillage" className="section scroll-mt-20">
        <div className="container-page">
          <div className="on-dark grid gap-10 overflow-hidden rounded-3xl bg-oxblood p-7 text-white sm:p-10 md:grid-cols-[1fr_1.2fr] md:gap-14 md:p-14">
            <div>
              <Label>For law graduates</Label>
              <h2 className="h2">Pupillage</h2>
              <p className="mt-5 text-[1.0625rem] sm:text-[1.125rem] leading-relaxed text-[#eddcd9]">
                We offer a six-month pupillage programme that gives you exposure to all our practice areas and to the essential
                non-legal work of running a law firm.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <div className="rounded-2xl border border-white/15 bg-white/5 px-5 py-4">
                  <p className="font-display text-[2rem] leading-none text-gold-light">6</p>
                  <p className="mt-1.5 text-sm text-muted-dark">month programme</p>
                </div>
                <div className="rounded-2xl border border-white/15 bg-white/5 px-5 py-4">
                  <p className="font-display text-[2rem] leading-none text-gold-light">30 Sept</p>
                  <p className="mt-1.5 text-sm text-muted-dark">deadline for next year’s intake</p>
                </div>
              </div>
            </div>
            <div className="rounded-2xl bg-white p-6 text-ink sm:p-8">
              <h3 className="h4">Minimum requirements</h3>
              <ul className="mt-4 divide-y divide-line">
                {pupillageRequirements.map((r) => (
                  <li key={r} className="flex items-start gap-3 py-3 text-body">
                    <span aria-hidden className="mt-0.5 grid h-6 w-6 flex-none place-items-center rounded-full bg-blush text-xs font-bold text-bordeaux">
                      ✓
                    </span>
                    {r}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-[1.0625rem] text-stone">
                To apply for pupillage in the following year, send your application by{" "}
                <strong className="text-ink">30 September</strong>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How to apply */}
      <section className="section bg-ivory">
        <div className="container-page">
          <div className="grid gap-6 md:grid-cols-[1fr_1.4fr] md:gap-16">
            <div>
              <Label>Applications</Label>
              <h2 className="h2">How to Apply</h2>
            </div>
            <p className="text-[1.0625rem] sm:text-[1.125rem] leading-relaxed text-body md:pt-10">
              Your application should include at the minimum the four items below. Only shortlisted applicants will be
              contacted.
            </p>
          </div>
          <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {applicationItems.map((it, i) => (
              <li key={it} className="rounded-2xl border border-line bg-white p-6">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-bordeaux font-semibold text-white">{i + 1}</span>
                <p className="mt-4 text-left text-[1.0625rem] leading-relaxed text-body">{it}</p>
              </li>
            ))}
          </ol>
          <div className="mt-10 flex flex-col gap-6 rounded-2xl border border-line bg-white p-6 md:flex-row md:items-center md:justify-between md:p-8">
            <p className="max-w-3xl text-[1.0625rem] sm:text-[1.125rem] leading-relaxed text-body">
              Email it to{" "}
              <a href={`mailto:${site.email}`} className="link">
                {site.email}
              </a>
              , or post it to {site.name}, {site.address.building}, {site.address.street}, {site.address.postal}.
            </p>
            <ButtonLink href={`mailto:${site.email}?subject=Application`} variant="primary" className="self-start md:self-auto">
              Email your application
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
