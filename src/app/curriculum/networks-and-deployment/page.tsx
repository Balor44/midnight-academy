import Link from "next/link";


export default function NetworksAndDeployment() {
  return (
    <main className="academy-pattern px-8 md:px-24 py-16 max-w-2xl">
      <Link href="/curriculum" className="font-mono text-sm text-[var(--color-muted)] hover:text-[var(--color-text)]">
        ← back to curriculum
      </Link>

      <p className="font-mono text-sm text-[var(--color-accent)] uppercase tracking-widest mt-8 mb-2">
        Module 13
      </p>

      <h1 className="font-display text-4xl mb-10">Networks and Deployment</h1>

      <p className="text-[var(--color-muted)] mb-8">
        You&apos;ve deployed to a local devnet. This module covers the other places your contract can live, and what changes when you leave your laptop.
      </p>

      <h2 className="font-display text-2xl mt-12 mb-4">The four networks</h2>

      <div className="overflow-x-auto mb-6"><table className="w-full text-left text-sm"><thead><tr><th className="font-mono text-xs uppercase tracking-widest text-[var(--color-accent)] py-2 pr-4 border-b border-[var(--color-surface)]">Network</th><th className="font-mono text-xs uppercase tracking-widest text-[var(--color-accent)] py-2 pr-4 border-b border-[var(--color-surface)]">What it&apos;s for</th></tr></thead><tbody><tr><td className="py-2 pr-4 align-top text-[var(--color-muted)] border-b border-[var(--color-surface)]"><strong className="text-[var(--color-text)]">Local</strong></td><td className="py-2 pr-4 align-top text-[var(--color-muted)] border-b border-[var(--color-surface)]">Your own devnet in Docker. Instant, free, pre-funded wallets.</td></tr><tr><td className="py-2 pr-4 align-top text-[var(--color-muted)] border-b border-[var(--color-surface)]"><strong className="text-[var(--color-text)]">Preview</strong></td><td className="py-2 pr-4 align-top text-[var(--color-muted)] border-b border-[var(--color-surface)]">A public test network, for trying things early.</td></tr><tr><td className="py-2 pr-4 align-top text-[var(--color-muted)] border-b border-[var(--color-surface)]"><strong className="text-[var(--color-text)]">Preprod</strong></td><td className="py-2 pr-4 align-top text-[var(--color-muted)] border-b border-[var(--color-surface)]">A public test network that mirrors production more closely.</td></tr><tr><td className="py-2 pr-4 align-top text-[var(--color-muted)] border-b border-[var(--color-surface)]"><strong className="text-[var(--color-text)]">Mainnet</strong></td><td className="py-2 pr-4 align-top text-[var(--color-muted)] border-b border-[var(--color-surface)]">The <span className="redact" tabIndex={0}>real</span> network.</td></tr></tbody></table></div>

      <p className="text-[var(--color-muted)] mb-6">
        As of November 2026 all three public networks run ledger 9. Each has its own endpoints for the node, indexer and proof server (you run the proof server yourself). Look them up in Midnight&apos;s environments page rather than copying from old tutorials.
      </p>

      <h2 className="font-display text-2xl mt-12 mb-4">Moving from local to Preprod</h2>

      <p className="text-[var(--color-muted)] mb-6">
        The contract and the test code don&apos;t change. What changes:
      </p>

      <ol className="list-decimal pl-6 mb-6 space-y-2 text-[var(--color-muted)]"><li><strong className="text-[var(--color-text)]">Network configuration:</strong> the network ID and endpoints.</li><li><strong className="text-[var(--color-text)]">The wallet:</strong> a real one, funded with tNIGHT from the faucet, then registered for DUST generation.</li><li><strong className="text-[var(--color-text)]">Secrets:</strong> your seed or mnemonic goes in an environment file that is <strong className="text-[var(--color-text)]">git-ignored</strong>. Never commit it or share it.</li><li><strong className="text-[var(--color-text)]">Patience:</strong> the first wallet sync on a public network takes far longer than on local.</li></ol>

      <p className="text-[var(--color-muted)] mb-6">
        Your starter&apos;s scripts (a Preprod test command, plus one to start a local proof server) wrap this. [VERIFY the exact script names in your starter.]
      </p>

      <h2 className="font-display text-2xl mt-12 mb-4">Test networks can be reset</h2>

      <p className="text-[var(--color-muted)] mb-6">
        Preview was relaunched as a brand-new chain on 7 November 2026. Contracts, balances and history from the old chain were gone. If your test contract vanishes, check whether the network was reset before assuming a bug, then re-fund, re-register for DUST, recompile and redeploy.
      </p>

      <h2 className="font-display text-2xl mt-12 mb-4">Recompiling changes your contract&apos;s keys</h2>

      <p className="text-[var(--color-muted)] mb-6">
        This surprises people. If you recompile a contract with a newer toolchain, its circuits get <strong className="text-[var(--color-text)]">different verifier keys</strong>, even if your source hasn&apos;t changed. The new artifacts no longer match what&apos;s already deployed, and Midnight.js will refuse to attach to it.
      </p>

      <ul className="list-disc pl-6 mb-6 space-y-2 text-[var(--color-muted)]"><li>To keep calling a deployed contract, <strong className="text-[var(--color-text)]">keep its original artifacts</strong> and the toolchain version that built them.</li><li>To move it to a new toolchain, its maintenance authority has to insert the new keys. A contract deployed <strong className="text-[var(--color-text)]">without</strong> a maintenance authority can&apos;t be moved, so you redeploy it as a new contract.</li></ul>

      <p className="text-[var(--color-muted)] mb-6">
        Decide whether your contract should be upgradeable <strong className="text-[var(--color-text)]">before</strong> you deploy it.
      </p>

      <h2 className="font-display text-2xl mt-12 mb-4">Before Mainnet</h2>

      <ul className="list-disc pl-6 mb-6 space-y-2 text-[var(--color-muted)]"><li>Test on Preprod with the exact versions Mainnet runs.</li><li>Never commit proving keys or seeds to a public repo.</li><li>Read Midnight&apos;s security guide: authenticating callers, validating inputs, enforcing deadlines, preventing replay.</li><li>Remember the fee is public and DUST isn&apos;t refunded (Module 09).</li></ul>

      <div className="mt-16 pt-8 border-t border-[var(--color-surface)]">
        <Link href="/curriculum/shielded-vs-unshielded" className="font-mono text-sm text-[var(--color-accent)]">
          Next: Module 14 — Shielded vs Unshielded Tokens →
        </Link>
      </div>
    </main>
  );
}
