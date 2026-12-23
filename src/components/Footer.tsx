import Link from "next/link";
export default function Footer(){
 return <footer className="border-t border-[var(--color-surface)] px-8 md:px-24 py-12">
  <div className="max-w-4xl flex flex-col gap-8">
   <div className="flex flex-wrap gap-x-8 gap-y-3 font-mono text-sm">
    <Link href="/curriculum/what-is-midnight" className="text-[var(--color-verified)]">Start Module 01</Link>
    <Link href="/events">Host an event</Link>
    <Link href="/partner">Fund a cohort</Link>
    <a href="https://github.com/Balor44/midnight-academy" target="_blank" rel="noreferrer">GitHub</a>
    <a href="https://x.com/0x_ObinnaNwafor" target="_blank" rel="noreferrer">X @0x_ObinnaNwafor</a>
   </div>
   <p className="text-sm text-[var(--color-muted)] max-w-2xl">Built by Nwafor Obinna Balor, Nightforce Charlie, Nigeria — developer onboarding for West Africa.</p>
   <p className="text-xs text-[var(--color-muted)] max-w-2xl">Independent community academy. Not affiliated with Midnight Foundation or the official Midnight Academy.</p>
  </div>
 </footer>
}
