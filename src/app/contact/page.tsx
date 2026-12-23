import type { Metadata } from "next";
import PageBackground from "@/components/PageBackground";
import { profile } from "@/lib/content";
import { asset } from "@/lib/asset";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with JJ LaDue (jj_disaster) by email, Instagram, or resume.",
};

export default function ContactPage() {
  const { email, instagramHandle, instagramUrl, resumeUrl } = profile.contact;

  return (
    <>
      <PageBackground name="contact" />
      <div className="shell contact">
        <section className="contact-plate" aria-label="Contact links">
          <div className="contact-list">
            <a className="contact-row" href={`mailto:${email}`}>
              <span className="contact-row__word">Email</span>
              <span className="contact-row__meta">
                <span>{email}</span>
              </span>
            </a>

            <a className="contact-row" href={instagramUrl} target="_blank" rel="noreferrer">
              <span className="contact-row__word">Instagram</span>
              <span className="contact-row__meta">
                <span>{instagramHandle}</span>
                <span className="contact-row__arrow" aria-hidden="true">
                  ↗
                </span>
                <span className="sr-only"> (opens in a new tab)</span>
              </span>
            </a>

            <a className="contact-row" href={asset(resumeUrl)} target="_blank" rel="noreferrer">
              <span className="contact-row__word">Resume</span>
              <span className="contact-row__meta">
                <span>PDF</span>
                <span className="contact-row__arrow" aria-hidden="true">
                  ↗
                </span>
                <span className="sr-only"> (opens in a new tab)</span>
              </span>
            </a>
          </div>
        </section>
      </div>
    </>
  );
}
