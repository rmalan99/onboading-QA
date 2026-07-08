import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-4 px-6 text-center">
      <h1 className="text-3xl font-bold gradient-text">404</h1>
      <p className="text-text-dim">Locale not supported.</p>
      <Link href="/es" className="text-accent underline">
        Go to /es
      </Link>
    </div>
  );
}
