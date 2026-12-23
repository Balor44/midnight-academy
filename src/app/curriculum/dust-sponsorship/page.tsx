import Link from "next/link";


export default function DustSponsorship() {
  return (
    <main className="academy-pattern px-8 md:px-24 py-16 max-w-2xl">
      <Link href="/curriculum" className="font-mono text-sm text-[var(--color-muted)] hover:text-[var(--color-text)]">
        ← back to curriculum
      </Link>

      <p className="font-mono text-sm text-[var(--color-accent)] uppercase tracking-widest mt-8 mb-2">
        Module 16
      </p>

      <h1 className="font-display text-4xl mb-10">DUST Sponsorship</h1>

      <p className="text-[var(--color-muted)] mb-8">
        A new user opens your DApp and wants to try it. They have no NIGHT and no DUST, so their first transaction fails. <strong className="text-[var(--color-text)]">DUST sponsorship</strong> fixes that: you pay the fee <span className="redact" tabIndex={0}>on their behalf</span>.
      </p>

      {/* **Author note:** I haven't read the sponsorship guide itself. This module is the concept, built from the DUST docs. Add the step-by-step code from docs.midnight.network/guides/dust-sponsorship after you've run it. [VERIFY] */}

      <h2 className="font-display text-2xl mt-12 mb-4">The idea</h2>

      <p className="text-[var(--color-muted)] mb-6">
        Fees are paid in DUST, and DUST can&apos;t be transferred (Module 09). But a transaction one wallet <strong className="text-[var(--color-text)]">built</strong> can have its fee <strong className="text-[var(--color-text)]">paid by another wallet</strong>. A sponsor wallet attaches the fee payment, using its own DUST. The user never needs to hold any.
      </p>

      <h2 className="font-display text-2xl mt-12 mb-4">Why you&apos;d do it</h2>

      <ul className="list-disc pl-6 mb-6 space-y-2 text-[var(--color-muted)]"><li><strong className="text-[var(--color-text)]">Onboarding:</strong> first-time users can try your app with no setup.</li><li><strong className="text-[var(--color-text)]">Cleaner UX:</strong> nobody asks a beginner to understand fee resources before they&apos;ve seen a benefit.</li><li><strong className="text-[var(--color-text)]">Campaigns:</strong> you can fund an event or a demo.</li></ul>

      <h2 className="font-display text-2xl mt-12 mb-4">What to watch out for</h2>

      <ul className="list-disc pl-6 mb-6 space-y-2 text-[var(--color-muted)]"><li><strong className="text-[var(--color-text)]">The sponsor pays real DUST.</strong> Fees aren&apos;t refunded, and they add up. Set limits per user and per day.</li><li><strong className="text-[var(--color-text)]">Abuse:</strong> an open sponsor wallet will be drained. Decide who qualifies and rate-limit.</li><li><strong className="text-[var(--color-text)]">The sponsor is a normal wallet.</strong> Everything from Module 09 applies: its DUST coins lock while transactions are in flight, and you must run one wallet instance per seed. Two instances on one seed collide with a double-spend error.</li><li><strong className="text-[var(--color-text)]">Fees are public:</strong> each DUST spend states its amount. Which DUST coin paid it, and what&apos;s left, stay private.</li><li><strong className="text-[var(--color-text)]">Keep the sponsor&apos;s key on a server,</strong> never in the browser.</li></ul>

      <h2 className="font-display text-2xl mt-12 mb-4">A sensible setup</h2>

      <ol className="list-decimal pl-6 mb-6 space-y-2 text-[var(--color-muted)]"><li>User builds their transaction in the browser.</li><li>Your server checks it against your rules, then balances and pays the fee from the sponsor wallet.</li><li>The finished transaction is submitted.</li></ol>

      <p className="text-[var(--color-muted)] mb-6">
        That&apos;s the end of the curriculum modules. Next: the guided projects, which put all of this into practice.
      </p>

      <div className="mt-16 pt-8 border-t border-[var(--color-surface)]">
        <Link href="/projects" className="font-mono text-sm text-[var(--color-accent)]">
          Next: Projects →
        </Link>
      </div>
    </main>
  );
}
