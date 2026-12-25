import type { ReactNode } from 'react';
import { GITHUB_URL, SITE_TITLE } from '../consts';
import { Mark } from './Mark';

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-svh flex-col lg:grid lg:grid-cols-[min(100svh,56vw)_minmax(0,1fr)]">
      <Mark className="block w-[min(100%,60svh)] lg:w-full lg:self-end" />
      <div className="flex grow flex-col p-6 sm:p-10 lg:p-12">
        <header className="flex items-baseline justify-between gap-6 text-lg">
          <a href="/" className="link font-bold tracking-tight">
            {SITE_TITLE}
          </a>
          <a href={GITHUB_URL} className="link">
            GitHub
          </a>
        </header>
        <main className="flex grow flex-col">{children}</main>
      </div>
    </div>
  );
}
