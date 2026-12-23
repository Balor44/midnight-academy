import Link from "next/link";
export default function Events(){return <main className="academy-pattern px-8 md:px-24 py-16"><div className="max-w-3xl">
<p className="font-mono text-sm tracking-widest uppercase text-[var(--color-verified)] mb-6">Developer events · West Africa</p>
<h1 className="font-display text-5xl leading-tight mb-8">One room. 25–40 developers. Everyone leaves with a <span className="redact" tabIndex={0}>private</span> app.</h1>
<p className="text-lg text-[var(--color-muted)] mb-12">A pilot Midnight developer workshop in Abuja or Enugu, run by Nwafor Obinna Balor, Nightforce Charlie. Half or full day, hands-on from the first hour — not a talk about privacy, a build session in it.</p>
<h2 className="font-display text-3xl mb-6">The day</h2>
<ol className="flex flex-col gap-5 text-[var(--color-muted)] mb-12">
<li><strong className="text-[var(--color-text)]">01 · Why Midnight</strong> — the privacy model, selective disclosure, what confidential apps unlock.</li>
<li><strong className="text-[var(--color-text)]">02 · Setup</strong> — environment running on every laptop, errors solved in the room.</li>
<li><strong className="text-[var(--color-text)]">03 · Fast track</strong> — Modules 01–04, guided, no one left behind.</li>
<li><strong className="text-[var(--color-text)]">04 · Build</strong> — Counter, then PIN Door: public proof, private input.</li>
<li><strong className="text-[var(--color-text)]">05 · Demo + next steps</strong> — deploy, show your repo, join the follow-up cohort path.</li></ol>
<h2 className="font-display text-3xl mb-6">Outcomes we report</h2>
<p className="text-[var(--color-muted)] mb-12">Registrations and attendance, environments set up, GitHub repos created, contracts built and deployed, photos, spend receipts, and how many attendees continue into the cohort. A public transparency report is published on this site after the event.</p>
<div className="flex flex-wrap gap-4"><Link href="/partner" className="bg-[var(--color-verified)] text-[var(--color-bg)] px-6 py-3 rounded-md font-medium">Fund the pilot</Link><a href="https://x.com/0x_ObinnaNwafor" target="_blank" rel="noreferrer" className="border border-[var(--color-muted)] px-6 py-3 rounded-md font-medium">Host / attend — DM on X</a></div>
</div></main>}
