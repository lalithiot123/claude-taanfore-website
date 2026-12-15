import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="notfound">
      <div>
        <h1 className="gold-text">404</h1>
        <p>This page could not be found — but the collection is waiting.</p>
        <Link href="/collection" className="btn btn--gold">
          View Collection
        </Link>
      </div>
    </div>
  );
}
