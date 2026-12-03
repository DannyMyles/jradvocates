import type { Metadata } from "next";
import { site } from "@/lib/site";
import { ContactForm } from "@/components/contact-form";
import { OpenNow } from "@/components/open-now";
import { MapEmbed } from "@/components/map-embed";
import { ClockIcon, IconBadge, MailboxIcon, MailIcon, MapPinIcon, PhoneIcon } from "@/components/icons";
import { PhotoHeader } from "@/components/photo-header";

export const metadata: Metadata = {
  title: "Contacts",
  // ?area= variants pre-fill the form; they are the same page for search engines.
  alternates: { canonical: "/contacts" },
  description: `Contact JR Advocates at ${site.address.short}. Call ${site.phone} or email ${site.email}.`,
};

export default function ContactsPage() {
  const details: { label: string; icon: React.ReactNode; body: React.ReactNode }[] = [
    {
      label: "Office",
      icon: <MapPinIcon />,
      body: (
        <>
          {site.address.lines.map((l) => (
            <span key={l} className="block">
              {l}
            </span>
          ))}
        </>
      ),
    },
    { label: "Telephone", icon: <PhoneIcon />, body: <a href={site.phoneHref}>{site.phone}</a> },
    {
      label: "Email",
      icon: <MailIcon />,
      body: (
        <a href={`mailto:${site.email}`} className="block">
          {site.email}
        </a>
      ),
    },
    {
      label: "Office hours",
      icon: <ClockIcon />,
      body: (
        <>
          {site.hours.label.replace(" · ", ", ")}
          <OpenNow />
        </>
      ),
    },
    { label: "Postal address", icon: <MailboxIcon />, body: site.address.postal },
  ];

  return (
    <>
      <PhotoHeader
        crumbs={[{ href: "/", label: "Home" }, { label: "Contacts" }]}
        kicker="Get in touch"
        title="We would like to work with you."
        intro="Tell us about your matter and the right person will get back to you within one business day."
        image="/images/hero/office-reception.jpg"
        alt="The JR Advocates reception"
        position="22% center"
      />
      <section className="container-page py-14 md:py-[72px]">
        <div className="grid gap-12 md:grid-cols-[1fr_1.5fr] md:gap-20">
          <dl className="space-y-6">
            {details.map((d) => (
              <div key={d.label}>
                <dt className="flex items-center gap-4 text-sm text-stone">
                  <IconBadge>{d.icon}</IconBadge>
                  {d.label}
                </dt>
                <dd className="-mt-2.5 pl-14 text-[1.0625rem] leading-snug font-medium [overflow-wrap:anywhere] [&_a]:decoration-bordeaux/40 [&_a]:underline-offset-4 [&_a:hover]:text-bordeaux [&_a:hover]:underline">
                  {d.body}
                </dd>
              </div>
            ))}
          </dl>
          <div className="rounded-xl border border-line bg-white p-6 shadow-[0_1px_2px_rgba(28,26,25,0.04),0_18px_40px_-28px_rgba(116,36,31,0.28)] sm:p-9">
            <h2 className="h3">Send Us a Message</h2>
            <p className="mt-1.5 mb-8 text-[0.9375rem] text-stone">
              We reply within one business day. Fields marked <span className="text-bordeaux">*</span> are required.
            </p>
            <ContactForm />
          </div>
        </div>

        <div className="mt-14">
          <MapEmbed />
        </div>
      </section>
    </>
  );
}
