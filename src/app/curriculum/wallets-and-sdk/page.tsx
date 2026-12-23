import Link from "next/link";


export default function WalletsAndSdk() {
  return (
    <main className="academy-pattern px-8 md:px-24 py-16 max-w-2xl">
      <Link href="/curriculum" className="font-mono text-sm text-[var(--color-muted)] hover:text-[var(--color-text)]">
        ← back to curriculum
      </Link>

      <p className="font-mono text-sm text-[var(--color-accent)] uppercase tracking-widest mt-8 mb-2">
        Module 12
      </p>

      <h1 className="font-display text-4xl mb-10">Wallets and the SDK</h1>

      <p className="text-[var(--color-muted)] mb-8">
        Your contract lives on-chain. Everything the user touches, balances, signing, paying fees, goes through a <strong className="text-[var(--color-text)]">wallet</strong>. This module maps the pieces so you know which library does what.
      </p>

      <h2 className="font-display text-2xl mt-12 mb-4">The pieces</h2>

      <ul className="list-disc pl-6 mb-6 space-y-2 text-[var(--color-muted)]"><li><strong className="text-[var(--color-text)]">Midnight.js</strong>: the TypeScript framework you use to deploy contracts and call circuits. It builds the transaction pipeline from a set of <strong className="text-[var(--color-text)]">providers</strong>.</li><li><strong className="text-[var(--color-text)]">Wallet SDK</strong>: builds and manages a wallet: keys, balances, DUST, signing, submitting.</li><li><strong className="text-[var(--color-text)]">DApp Connector API</strong>: how a web app talks to a user&apos;s wallet (such as Lace) in the browser, so your page never handles their <span className="redact" tabIndex={0}>keys</span>.</li><li><strong className="text-[var(--color-text)]">Indexer</strong>: reads chain data for you, so apps can query contract state quickly.</li><li><strong className="text-[var(--color-text)]">Proof server</strong>: Module 11.</li></ul>

      <h2 className="font-display text-2xl mt-12 mb-4">Two ways to get a wallet</h2>

      <p className="text-[var(--color-muted)] mb-6">
        <strong className="text-[var(--color-text)]">Server or script wallet.</strong> You build a wallet from a seed in a Node.js process. It&apos;s what the starter&apos;s tests use: good for scripts, deploys and automation. Never put a real seed in client-side code or in a repository.
      </p>

      <p className="text-[var(--color-muted)] mb-6">
        <strong className="text-[var(--color-text)]">Browser wallet.</strong> The user&apos;s own wallet, connected through the DApp Connector API. Your app asks it to balance and sign transactions. This is how real users interact, and the right default for anything public.
      </p>

      <h2 className="font-display text-2xl mt-12 mb-4">Version warning</h2>

      <p className="text-[var(--color-muted)] mb-6">
        The libraries moved a lot with the ledger 9 upgrade (Mainnet, 6 November 2026). The docs list these for the public networks: Wallet SDK <strong className="text-[var(--color-text)]">2.0.1</strong> and Midnight.js <strong className="text-[var(--color-text)]">5.0.1</strong>. A few changes that will break older tutorials:
      </p>

      <ul className="list-disc pl-6 mb-6 space-y-2 text-[var(--color-muted)]"><li>Wallet SDK 1.x <strong className="text-[var(--color-text)]">cannot transact</strong> on Mainnet after the upgrade.</li><li>Midnight.js 5 ships as ES modules only and needs a network ID and a transaction time-to-live in the providers config. The old <code className="font-mono text-sm text-[var(--color-text)]">{"setNetworkId()"}</code> call is gone.</li><li>Wallets start from seeds, and the transaction-building methods no longer take a secret keys argument.</li><li>A transaction built in the old ledger 8 format is rejected with an era mismatch error. Rebuild it.</li></ul>

      <p className="text-[var(--color-muted)] mb-6">
        If a tutorial&apos;s code fails with an import or type error, check its versions against the compatibility matrix before debugging anything else.
      </p>

      <h2 className="font-display text-2xl mt-12 mb-4">What a wallet needs to deploy</h2>

      <ol className="list-decimal pl-6 mb-6 space-y-2 text-[var(--color-muted)]"><li>Funds: NIGHT (tNIGHT on test networks) from a faucet.</li><li>A DUST registration, so it can pay fees (Module 09).</li><li>A running proof server (Module 11).</li><li>A synced connection to the indexer.</li></ol>

      <div className="border-l-2 border-[var(--color-accent)] pl-4 my-6">
        <p className="font-mono text-sm text-[var(--color-accent)] mb-1">Snag: the wallet shows no balance even though you funded it</p>
        <p className="text-[var(--color-muted)]">Wait for it to sync. A wallet that hasn&apos;t caught up to the indexer shows nothing, and on a public network the first sync can take a long time.</p>
      </div>

      <div className="mt-16 pt-8 border-t border-[var(--color-surface)]">
        <Link href="/curriculum/networks-and-deployment" className="font-mono text-sm text-[var(--color-accent)]">
          Next: Module 13 — Networks and Deployment →
        </Link>
      </div>
    </main>
  );
}
