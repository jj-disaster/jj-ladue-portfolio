import Link from "next/link";
import NameLockup from "@/components/NameLockup";
import PageBackground from "@/components/PageBackground";
import { getWork, type Work } from "@/lib/content";
import { asset } from "@/lib/asset";

function work(slug: string): Work {
  const w = getWork(slug);
  if (!w) throw new Error(`Missing work: ${slug}`);
  return w;
}

const fountain = work("fountain-to-be-rain");
const guestbook = work("guest-book");
const voidWork = work("void");
const screens = work("e-equals-s");
const jword = work("j-word");
const mist = work("mist-migration");
const mir = work("machine-lab-show");

function Tile({
  work,
  className,
  priority = false,
}: {
  work: Work;
  className: string;
  priority?: boolean;
}) {
  return (
    <Link
      href={`/work/${work.slug}/`}
      className={`tile ${className}`}
      aria-label={`View ${work.title}, ${work.year}`}
    >
      <img
        src={asset(work.images[0].src)}
        width={work.images[0].width}
        height={work.images[0].height}
        alt=""
        decoding="async"
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
      />
      <span className="tile__cap" aria-hidden="true">
        <span>{work.title}</span>
        <span className="tile__year">{work.year}</span>
      </span>
    </Link>
  );
}

export default function WorkPage() {
  return (
    <>
      <PageBackground name="work" />
      <div className="shell work-page">
        <section className="work-hero" aria-labelledby="work-name">
          <div className="name-block">
            <NameLockup />
          </div>
        </section>

        <div className="mosaic">
          {/* Order here is the mobile reading order (Mist Migration leads);
              desktop places each tile on the 12-column grid explicitly. */}
          <Tile work={mist} className="tile--mist" priority />
          <Tile work={guestbook} className="tile--guestbook" priority />
          <Tile work={jword} className="tile--jword" />
          <Tile work={voidWork} className="tile--void" priority />
          <Tile work={screens} className="tile--screens" />
          <Tile work={fountain} className="tile--fountain" />
          <Tile work={mir} className="tile--mir" />
        </div>
      </div>
    </>
  );
}
