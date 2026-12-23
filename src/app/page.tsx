import Link from "next/link";
import DiscloseWidget from "../components/DiscloseWidget";
export default function Home() {
  return (
    <main
      className="min-h-screen flex flex-col justify-center px-8 md:px-24"
      style={{ backgroundImage: "url('/pattern-redact.svg')", backgroundRepeat: "repeat" }}
    >
      <div className="max-w-3xl">
        <p className="font-mono text-sm tracking-widest uppercase text-[var(--color-accent)] mb-6">
          Midnight Academy
        </p>

        <h1 className="font-display text-5xl md:text-7xl leading-tight mb-8">
          Learn to build <span className="redact" tabIndex={0}>confidential</span> apps
          <br />
          on a <span className="redact" tabIndex={0}>public</span> blockchain.
        </h1>

        <p className="text-lg text-[var(--color-muted)] max-w-xl mb-10">
          Midnight lets you choose exactly what&apos;s public and what stays
          private — and prove it&apos;s true without revealing it. This is
          the guided, step-by-step path to actually building on it.
        </p>

        <p className="font-mono text-sm text-[var(--color-muted)] mb-10">
          hover the highlighted words above to reveal them — that&apos;s the
          whole idea of this chain.
        </p>

        <div className="flex gap-4">
          <Link
            href="/curriculum/what-is-midnight"
            className="bg-[var(--color-accent)] text-[var(--color-bg)] px-6 py-3 rounded-md font-medium hover:opacity-90 transition"
          >
            Start learning
          </Link>
          <Link
            href="/curriculum"
            className="border border-[var(--color-muted)] px-6 py-3 rounded-md font-medium hover:border-[var(--color-text)] transition"
          >
            See the curriculum
          </Link>
        </div>
        <div className="mt-12"><DiscloseWidget /></div>
      </div>
      <section className="max-w-4xl py-12 border-t border-[var(--color-surface)]">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 font-mono">
          <div><p className="text-3xl text-[var(--color-verified)]">16</p><p className="text-sm text-[var(--color-muted)] mt-1">modules</p></div>
          <div><p className="text-3xl text-[var(--color-verified)]">9</p><p className="text-sm text-[var(--color-muted)] mt-1">guided projects</p></div>
          <div><p className="text-3xl text-[var(--color-verified)]">3</p><p className="text-sm text-[var(--color-muted)] mt-1">learning paths</p></div>
          <div><p className="text-3xl text-[var(--color-verified)]">WA</p><p className="text-sm text-[var(--color-muted)] mt-1">West Africa focus</p></div>
        </div>
        <p className="mt-10 text-[var(--color-muted)]">Built by <strong className="text-[var(--color-text)]">Nwafor Obinna Balor</strong>, Nightforce Charlie, Nigeria — running developer onboarding for West Africa, from first setup to deployed confidential apps.</p>
      </section>
      <section className="max-w-4xl py-24 border-t border-[var(--color-surface)]">
        <p className="font-mono text-sm tracking-widest uppercase text-[var(--color-accent)] mb-4">
          How it works
        </p>
        <h2 className="font-display text-3xl mb-12">From zero to a deployed contract.</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <span className="font-mono text-[var(--color-accent)] text-sm">01</span>
            <h3 className="text-lg mt-2 mb-2">Learn the fundamentals</h3>
            <p className="text-[var(--color-muted)] text-sm">
              Sixteen modules, zero assumptions. What Midnight is, how blockchains work, and a real environment setup, errors included.
            </p>
          </div>
          <div>
            <span className="font-mono text-[var(--color-accent)] text-sm">02</span>
            <h3 className="text-lg mt-2 mb-2">Build real contracts</h3>
            <p className="text-[var(--color-muted)] text-sm">
              Nine guided projects, each teaching one new idea, from a simple counter to selective-disclosure identity checks.
            </p>
          </div>
          <div>
            <span className="font-mono text-[var(--color-accent)] text-sm">03</span>
            <h3 className="text-lg mt-2 mb-2">Ship something real</h3>
            <p className="text-[var(--color-muted)] text-sm">
              See what&apos;s actually being built on Midnight right now, and where to take your own project next.
            </p>
          </div>
        </div>
      </section>
      <section className="max-w-4xl py-24 border-t border-[var(--color-surface)]">
        <p className="font-mono text-sm tracking-widest uppercase text-[var(--color-accent)] mb-4">
          What&apos;s here
        </p>
        <h2 className="font-display text-3xl mb-12">Everything you need, in one place.</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <Link href="/curriculum" className="block border border-[var(--color-surface)] rounded-lg p-6 hover:border-[var(--color-accent)] transition">
            <h3 className="text-lg mb-2">Curriculum</h3>
            <p className="text-[var(--color-muted)] text-sm">Sixteen modules from zero to a deployed contract.</p>
          </Link>
          <Link href="/projects" className="block border border-[var(--color-surface)] rounded-lg p-6 hover:border-[var(--color-accent)] transition">
            <h3 className="text-lg mb-2">Projects</h3>
            <p className="text-[var(--color-muted)] text-sm">Nine guided builds, each teaching one new concept.</p>
          </Link>
          <Link href="/glossary" className="block border border-[var(--color-surface)] rounded-lg p-6 hover:border-[var(--color-accent)] transition">
            <h3 className="text-lg mb-2">Glossary</h3>
            <p className="text-[var(--color-muted)] text-sm">Every Midnight-specific term, in plain language.</p>
          </Link>
          <Link href="/videos" className="block border border-[var(--color-surface)] rounded-lg p-6 hover:border-[var(--color-accent)] transition">
            <h3 className="text-lg mb-2">Videos</h3>
            <p className="text-[var(--color-muted)] text-sm">Official talks and walkthroughs, embedded directly.</p>
          </Link>
        </div>
      </section>

      <section className="max-w-4xl py-24 border-t border-[var(--color-surface)]">
        <p className="font-mono text-sm tracking-widest uppercase text-[var(--color-accent)] mb-4">Learning paths</p>
        <h2 className="font-display text-3xl mb-12">Pick your path. Build in public, keep data private.</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link href="/curriculum/what-is-midnight" className="block border border-[var(--color-surface)] rounded-lg p-6 hover:border-[var(--color-verified)] transition"><p className="font-mono text-sm text-[var(--color-verified)]">Beginner · 01–05</p><h3 className="text-lg mt-3 mb-2">First contract</h3><p className="text-[var(--color-muted)] text-sm">Midnight basics, environment setup, folder structure. Outcome: a running first project.</p></Link>
          <Link href="/curriculum/compact-in-depth" className="block border border-[var(--color-surface)] rounded-lg p-6 hover:border-[var(--color-verified)] transition"><p className="font-mono text-sm text-[var(--color-verified)]">Builder · 06–13</p><h3 className="text-lg mt-3 mb-2">Private by design</h3><p className="text-[var(--color-muted)] text-sm">Compact, witnesses, commitments, testing, wallets, deployment. Outcome: tested, deployed contracts.</p></Link>
          <Link href="/curriculum/shielded-vs-unshielded" className="block border border-[var(--color-surface)] rounded-lg p-6 hover:border-[var(--color-verified)] transition"><p className="font-mono text-sm text-[var(--color-verified)]">Advanced · 14–16 + projects</p><h3 className="text-lg mt-3 mb-2">Ship a dApp</h3><p className="text-[var(--color-muted)] text-sm">Shielded tokens, full-stack apps, DUST sponsorship, guided projects. Outcome: a capstone you can demo.</p></Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6">
          <Link href="/events" className="block border border-[var(--color-surface)] rounded-lg p-6 hover:border-[var(--color-verified)] transition"><h3 className="text-lg mb-2">Developer events</h3><p className="text-[var(--color-muted)] text-sm">A pilot workshop for 25–40 developers in Abuja or Enugu. Everyone leaves with a repo.</p></Link>
          <Link href="/partner" className="block border border-[var(--color-surface)] rounded-lg p-6 hover:border-[var(--color-verified)] transition"><h3 className="text-lg mb-2">Partner / fund</h3><p className="text-[var(--color-muted)] text-sm">Fund one pilot event or a cohort, with public reporting on outcomes and spend.</p></Link>
        </div>
      </section>
      <section className="max-w-4xl py-24 border-t border-[var(--color-surface)] text-center">
        <h2 className="font-display text-3xl mb-6">Ready to build something private?</h2>
        <p className="text-[var(--color-muted)] mb-8 max-w-xl mx-auto">
          Start with Module 01. No blockchain experience required, no cryptography background needed.
        </p>
        <Link
          href="/curriculum/what-is-midnight"
          className="inline-block bg-[var(--color-accent)] text-[var(--color-bg)] px-6 py-3 rounded-md font-medium hover:opacity-90 transition"
        >
          Start learning
        </Link>
      </section>
    </main>
  );
}