import type { Metadata } from "next";
import PageBackground from "@/components/PageBackground";
import { profile } from "@/lib/content";
import { asset } from "@/lib/asset";

export const metadata: Metadata = {
  title: "About",
  description:
    "jj_disaster (JJ LaDue) is a Los Angeles based new media artist and creative technologist working in real-time computing, live visuals, and interactive installation.",
};

export default function AboutPage() {
  return (
    <>
      <PageBackground name="about" />
      <div className="shell about">
        <section className="about-lead" aria-label="Approach">
          <p className="epigraph">
            <span className="epigraph__mark" aria-hidden="true">
              »
            </span>
            {profile.valueLine}
          </p>
        </section>

        <section className="about-panels" aria-label="Biography">
          <div className="plate plate--bio">
            <div className="bio-text">
              {profile.bio.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>
          </div>

          <figure className="plate plate--headshot">
            <img
              src={asset(profile.headshot.src)}
              width={886}
              height={886}
              alt={profile.headshot.alt}
              decoding="async"
            />
          </figure>
        </section>

        <section className="experience" aria-labelledby="experience-title">
          <h2 className="experience__title" id="experience-title">
            Experience
          </h2>

          {/* Typographic stand-ins for logos; swap in real marks when available. */}
          <div className="logo-wall">
            <div className="logo-cell logo-cell--calarts">
              <span className="wm wm--calarts">CalArts</span>
              <span className="wm-note">{profile.experience.central.note}</span>
            </div>

            <div className="logo-cell logo-cell--tiat">
              <span className="wm wm--tiat">tiat</span>
            </div>

            <div className="logo-cell logo-cell--spectra">
              <span className="wm wm--spectra">Spectra Studio</span>
            </div>

            <div className="logo-cell logo-cell--water">
              <span className="wm wm--water">Water &amp; Power</span>
            </div>

            <div className="logo-cell logo-cell--cevera">
              <span className="wm wm--cevera">Cevera Yoon</span>
            </div>

            <div className="logo-cell logo-cell--jword">
              <span className="wm wm--jword">{profile.experience.group.name}</span>
              <span className="wm-note">{profile.experience.group.note}</span>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
