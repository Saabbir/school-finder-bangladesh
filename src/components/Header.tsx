import Link from "next/link";

export function Header() {
  return (
    <header className="border-b border-black/10 dark:border-white/10">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="text-lg font-semibold tracking-tight">
          School Finder Bangladesh
        </Link>
        <nav className="flex items-center gap-6 text-sm">
          <Link href="/schools" className="hover:underline">
            Browse Schools
          </Link>
          <Link href="/guides" className="hover:underline">
            Guides
          </Link>
        </nav>
      </div>
    </header>
  );
}
