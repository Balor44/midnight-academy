import Link from "next/link";


export default function ShieldedVsUnshielded() {
  return (
    <main className="academy-pattern px-8 md:px-24 py-16 max-w-2xl">
      <Link href="/curriculum" className="font-mono text-sm text-[var(--color-muted)] hover:text-[var(--color-text)]">
        ← back to curriculum
      </Link>

      <p className="font-mono text-sm text-[var(--color-accent)] uppercase tracking-widest mt-8 mb-2">
        Module 14
      </p>

      <h1 className="font-display text-4xl mb-10">Shielded vs Unshielded Tokens</h1>

      <p className="text-[var(--color-muted)] mb-8">
        Midnight has two kinds of token, and picking the wrong one is the most common way to accidentally leak data you meant to protect.
      </p>

      {/* **Author note:** this is the thinnest module because I didn't read the token docs in full. Expand it from docs.midnight.network/tokens and the Zswap concept page, and compile any code you add. [VERIFY everything below the first section.] */}

      <h2 className="font-display text-2xl mt-12 mb-4">The difference</h2>

      <ul className="list-disc pl-6 mb-6 space-y-2 text-[var(--color-muted)]"><li><strong className="text-[var(--color-text)]">Unshielded</strong> tokens move in public. Anyone can see who sent what to whom, like a normal blockchain. <strong className="text-[var(--color-text)]">NIGHT</strong> is unshielded.</li><li><strong className="text-[var(--color-text)]">Shielded</strong> tokens move privately. The network can verify a payment is valid without learning the amounts or parties. <strong className="text-[var(--color-text)]">DUST</strong>, the fee resource, is <span className="redact" tabIndex={0}>shielded</span>.</li></ul>

      <h2 className="font-display text-2xl mt-12 mb-4">The privacy trap</h2>

      <p className="text-[var(--color-muted)] mb-6">
        A contract that accepts an <strong className="text-[var(--color-text)]">unshielded</strong> payment reveals the payer and the amount, no matter how careful the rest of the contract is. If privacy is the point of your app, think about this at design time, not after.
      </p>

      <p className="text-[var(--color-muted)] mb-6">
        The compiler helps: it treats unshielded token transfers as a place where private data leaves the proof, so it requires <code className="font-mono text-sm text-[var(--color-text)]">{"disclose()"}</code> there. The same applies to ledger writes and to the return values of exported circuits. When you see the compiler asking for a <code className="font-mono text-sm text-[var(--color-text)]">{"disclose()"}</code>, it&apos;s telling you something is about to become visible.
      </p>

      <h2 className="font-display text-2xl mt-12 mb-4">Choosing</h2>

      <div className="overflow-x-auto mb-6"><table className="w-full text-left text-sm"><thead><tr><th className="font-mono text-xs uppercase tracking-widest text-[var(--color-accent)] py-2 pr-4 border-b border-[var(--color-surface)]">If your contract needs to...</th><th className="font-mono text-xs uppercase tracking-widest text-[var(--color-accent)] py-2 pr-4 border-b border-[var(--color-surface)]">Think about...</th></tr></thead><tbody><tr><td className="py-2 pr-4 align-top text-[var(--color-muted)] border-b border-[var(--color-surface)]">Hide who paid or how much</td><td className="py-2 pr-4 align-top text-[var(--color-muted)] border-b border-[var(--color-surface)]">Shielded tokens</td></tr><tr><td className="py-2 pr-4 align-top text-[var(--color-muted)] border-b border-[var(--color-surface)]">Be transparent, like public treasury funds</td><td className="py-2 pr-4 align-top text-[var(--color-muted)] border-b border-[var(--color-surface)]">Unshielded tokens</td></tr><tr><td className="py-2 pr-4 align-top text-[var(--color-muted)] border-b border-[var(--color-surface)]">Pay network fees</td><td className="py-2 pr-4 align-top text-[var(--color-muted)] border-b border-[var(--color-surface)]">DUST, which you don&apos;t transfer: it&apos;s generated from NIGHT</td></tr></tbody></table></div>

      <h2 className="font-display text-2xl mt-12 mb-4">A note on ledger 9</h2>

      <p className="text-[var(--color-muted)] mb-6">
        Ledger 9 added contract-to-contract calls and event emission. In this first phase both are limited to <strong className="text-[var(--color-text)]">unshielded</strong> data.
      </p>

      <div className="mt-16 pt-8 border-t border-[var(--color-surface)]">
        <Link href="/curriculum/full-stack-dapps" className="font-mono text-sm text-[var(--color-accent)]">
          Next: Module 15 — Your First Full-Stack DApp →
        </Link>
      </div>
    </main>
  );
}
