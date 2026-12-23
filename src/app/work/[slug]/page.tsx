import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { works, getWork, getNextWork } from "@/lib/content";
import { asset } from "@/lib/asset";

export const dynamicParams = false;

export function generateStaticParams() {
  return works.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const work = getWork(slug);
  if (!work) return { title: "Not found" };
  return {
    title: work.title,
    description: `${work.title} (${work.year}) by JJ LaDue.`,
  };
}

export default async function WorkDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const work = getWork(slug);
  if (!work) notFound();

  const next = getNextWork(work.slug);

  return (
    <article className="shell work-detail">
      <div className="work-detail__top">
        <Link href="/" className="back-link">
          <span aria-hidden="true">←</span> Work
        </Link>
      </div>

      <header className="work-head">
        <h1 className="work-title">{work.title}</h1>
        <span className="work-year">{work.year}</span>
      </header>

      <div className="work-plates">
        {work.images.map((img, i) => (
          <figure className="work-plate" key={img.src}>
            <img
              src={asset(img.src)}
              width={img.width}
              height={img.height}
              alt={img.alt}
              decoding="async"
              loading={i === 0 ? "eager" : "lazy"}
              fetchPriority={i === 0 ? "high" : undefined}
            />
          </figure>
        ))}
      </div>

      <nav className="work-pager" aria-label="More work">
        <Link href={`/work/${next.slug}/`} className="work-pager__link">
          <span className="work-pager__label">Next work</span>
          <span className="work-pager__name">{next.title}</span>
        </Link>
      </nav>
    </article>
  );
}
