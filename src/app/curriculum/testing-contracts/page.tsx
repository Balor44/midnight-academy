import Link from "next/link";


export default function TestingContracts() {
  return (
    <main className="academy-pattern px-8 md:px-24 py-16 max-w-2xl">
      <Link href="/curriculum" className="font-mono text-sm text-[var(--color-muted)] hover:text-[var(--color-text)]">
        ← back to curriculum
      </Link>

      <p className="font-mono text-sm text-[var(--color-accent)] uppercase tracking-widest mt-8 mb-2">
        Module 10
      </p>

      <h1 className="font-display text-4xl mb-10">Testing Your Contracts</h1>

      <p className="text-[var(--color-muted)] mb-8">
        You proved in Module 04 that a deploy works. This module teaches you to test the rules themselves: that a wrong PIN is rejected, that a mismatched reveal fails, that a value you meant to keep <span className="redact" tabIndex={0}>private</span> stays private.
      </p>

      <h2 className="font-display text-2xl mt-12 mb-4">Two levels of testing</h2>

      <p className="text-[var(--color-muted)] mb-6">
        <strong className="text-[var(--color-text)]">1. Fast, no network: run circuits locally.</strong> The compiled contract is plain JavaScript. You can construct it with your witnesses, build a circuit context with the runtime&apos;s helpers, call a circuit, and read the resulting ledger state. Nothing is deployed and no proof is made, so it takes milliseconds. Use this for logic.
      </p>

      <p className="text-[var(--color-muted)] mb-6">
        <strong className="text-[var(--color-text)]">2. Full, on a local devnet.</strong> Deploy to the Docker devnet from Module 04 and call circuits for real, with real proofs. It&apos;s slower (tens of seconds per transaction) but it checks the whole path: wallet, fees, proving, the node.
      </p>

      <h2 className="font-display text-2xl mt-12 mb-4">Testing rejection</h2>

      <p className="text-[var(--color-muted)] mb-6">
        The most valuable tests are the &quot;this must fail&quot; ones:
      </p>

      <pre className="font-mono text-xs bg-[var(--color-surface)] p-4 rounded-md overflow-x-auto mb-6 leading-relaxed"><code>{`await expect(call('enter')).rejects.toThrow('Wrong PIN');`}</code></pre>

      <p className="text-[var(--color-muted)] mb-6">
        The text must match the message in your <code className="font-mono text-sm text-[var(--color-text)]">{"assert"}</code>. Because circuits run locally before proving, these failures happen fast, even in a full devnet test.
      </p>

      <h2 className="font-display text-2xl mt-12 mb-4">Testing privacy</h2>

      <p className="text-[var(--color-muted)] mb-6">
        Check what&apos;s on the ledger after each step. For the sealed prediction from Module 08:
      </p>

      <ul className="list-disc pl-6 mb-6 space-y-2 text-[var(--color-muted)]"><li>After <code className="font-mono text-sm text-[var(--color-text)]">{"commit"}</code>, assert <code className="font-mono text-sm text-[var(--color-text)]">{"commitments"}</code> has one entry and <code className="font-mono text-sm text-[var(--color-text)]">{"revealed"}</code> is empty.</li><li>After <code className="font-mono text-sm text-[var(--color-text)]">{"reveal"}</code>, assert <code className="font-mono text-sm text-[var(--color-text)]">{"revealed"}</code> holds your value.</li><li>Never assert on a value you intended to keep private. If you find yourself able to, that&apos;s a bug.</li></ul>

      <h2 className="font-display text-2xl mt-12 mb-4">Running a full test</h2>

      <p className="text-[var(--color-muted)] mb-6">
        The starter&apos;s scripts bring up the devnet for you:
      </p>

      <pre className="font-mono text-xs bg-[var(--color-surface)] p-4 rounded-md overflow-x-auto mb-6 leading-relaxed"><code>{`yarn env:up       # node, indexer and proof server in Docker
yarn wait:dust    # wait until the pre-funded wallet can pay fees
yarn test:local
yarn env:down     # when finished`}</code></pre>

      <div className="border-l-2 border-[var(--color-accent)] pl-4 my-6">
        <p className="font-mono text-sm text-[var(--color-accent)] mb-1">Snag: &quot;Wallet.InsufficientFunds&quot; on the first deploy</p>
        <p className="text-[var(--color-muted)]">A fresh devnet needs a few seconds to generate DUST for its pre-funded wallet. Run <code className="font-mono text-sm text-[var(--color-text)]">{"yarn wait:dust"}</code> before testing. [VERIFY these script names exist in whatever starter you&apos;ve pinned in Module 04.]</p>
      </div>

      <h2 className="font-display text-2xl mt-12 mb-4">Habits worth having</h2>

      <ul className="list-disc pl-6 mb-6 space-y-2 text-[var(--color-muted)]"><li><strong className="text-[var(--color-text)]">One concept per test</strong>, named for what it proves.</li><li><strong className="text-[var(--color-text)]">Test the boundary, not the happy path only.</strong> Values just under and just over a limit.</li><li><strong className="text-[var(--color-text)]">Never test with a real wallet&apos;s seed.</strong> Use the devnet&apos;s pre-funded one.</li></ul>

      <div className="mt-16 pt-8 border-t border-[var(--color-surface)]">
        <Link href="/curriculum/proof-server-debugging" className="font-mono text-sm text-[var(--color-accent)]">
          Next: Module 11 — The Proof Server and Debugging →
        </Link>
      </div>
    </main>
  );
}
