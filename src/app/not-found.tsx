import Link from "next/link";

export default function NotFound() {
  return (
    <div className="shell">
      <div className="not-found">
        <h1 className="not-found__title">Nothing here.</h1>
        <p className="not-found__note">This page isn’t part of the exhibition.</p>
        <Link href="/" className="not-found__link">
          Back to work
        </Link>
      </div>
    </div>
  );
}
