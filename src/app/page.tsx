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

function WorkItem({
  work,
  priority = false,
  className = "",
}: {
  work: Work;
  priority?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={`/work/${work.slug}/`}
      className={`work-item ${className}`}
      aria-label={`View ${work.title}, ${work.year}`}
    >
      <span className="work-item__frame">
        <img
          src={asset(work.images[0].src)}
          width={work.images[0].width}
          height={work.images[0].height}
          alt=""
          decoding="async"
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : undefined}
        />
      </span>
      <span className="work-item__meta" aria-hidden="true">
        <span className="work-item__title">{work.title}</span>
        <span className="work-item__year">{work.year}</span>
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

        {/* Column-first index, after the Sodeoka "Practice" archive: the
            columns start on one line and flow independently from there, and
            every plate keeps its source proportions instead of being cropped
            into a shared row height. */}
        <div className="work-index">
          <div className="work-col">
            <div className="work-stack work-stack--guestbook">
              <WorkItem work={guestbook} priority />
            </div>
            <div className="work-stack work-stack--void">
              <WorkItem work={voidWork} />
            </div>
          </div>

          <div className="work-col">
            <div className="work-stack work-stack--mist">
              <WorkItem work={mist} priority />
              <WorkItem work={jword} />
            </div>
            <div className="work-stack work-stack--screens">
              <WorkItem work={fountain} />
              <WorkItem work={screens} />
            </div>
          </div>
        </div>

        <div className="work-horizon">
          <WorkItem work={mir} className="work-item--horizon" />
        </div>
      </div>
    </>
  );
}
