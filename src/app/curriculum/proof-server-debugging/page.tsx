import Link from "next/link";


export default function ProofServerDebugging() {
  return (
    <main className="academy-pattern px-8 md:px-24 py-16 max-w-2xl">
      <Link href="/curriculum" className="font-mono text-sm text-[var(--color-muted)] hover:text-[var(--color-text)]">
        ← back to curriculum
      </Link>

      <p className="font-mono text-sm text-[var(--color-accent)] uppercase tracking-widest mt-8 mb-2">
        Module 11
      </p>

      <h1 className="font-display text-4xl mb-10">The Proof Server and Debugging</h1>

      <p className="text-[var(--color-muted)] mb-8">
        The proof server is the part that turns your <span className="redact" tabIndex={0}>private</span> inputs into a zero-knowledge proof. Understanding it explains most of the strange errors you&apos;ll meet.
      </p>

      <h2 className="font-display text-2xl mt-12 mb-4">What it does</h2>

      <p className="text-[var(--color-muted)] mb-6">
        When you call a circuit, your machine runs it locally, then hands the inputs to the <strong className="text-[var(--color-text)]">proof server</strong>, which generates the proof. The network gets the proof and the public values. It never gets your private data.
      </p>

      <p className="text-[var(--color-muted)] mb-6">
        That also means <strong className="text-[var(--color-text)]">the proof server sees your private inputs</strong> while it works. So run it on a machine you control. Midnight&apos;s docs advise against remote proving for exactly this reason.
      </p>

      <h2 className="font-display text-2xl mt-12 mb-4">Running one</h2>

      <pre className="font-mono text-xs bg-[var(--color-surface)] p-4 rounded-md overflow-x-auto mb-6 leading-relaxed"><code>{`docker run -p 6300:6300 midnightntwrk/proof-server:9.0.2 midnight-proof-server -v`}</code></pre>

      <p className="text-[var(--color-muted)] mb-6">
        Port 6300 is the usual one. Use the version listed for your network in the compatibility matrix (9.0.2 for ledger 9 at the time of writing). The local devnet from Module 04 starts one for you.
      </p>

      <h2 className="font-display text-2xl mt-12 mb-4">Where errors come from</h2>

      <p className="text-[var(--color-muted)] mb-6">
        Errors fall into three stages. Knowing which stage you&apos;re in tells you where to look.
      </p>

      <p className="text-[var(--color-muted)] mb-6">
        <strong className="text-[var(--color-text)]">1. Compile time.</strong> The compiler rejects your Compact. The classic is a disclosure error: private data reaching a public place. The message names the value, where it would leak, and the path between them.
      </p>

      <p className="text-[var(--color-muted)] mb-6">
        <strong className="text-[var(--color-text)]">2. Local execution.</strong> Before any proof, the circuit runs on your machine. A failed <code className="font-mono text-sm text-[var(--color-text)]">{"assert"}</code> stops here with your message, for example <code className="font-mono text-sm text-[var(--color-text)]">{"failed assert: Wrong PIN"}</code>.
      </p>

      <p className="text-[var(--color-muted)] mb-6">
        <strong className="text-[var(--color-text)]">3. Proving and submitting.</strong> The proof server or the node rejects it. These look scarier.
      </p>

      <h2 className="font-display text-2xl mt-12 mb-4">A quick field guide</h2>

      <div className="border-l-2 border-[var(--color-accent)] pl-4 my-6">
        <p className="font-mono text-sm text-[var(--color-accent)] mb-1">Snag: &quot;Failed to connect to Proof Server: Transport error&quot;</p>
        <p className="text-[var(--color-muted)]">The proof server isn&apos;t running, or your config points at the wrong address. Anything that spends DUST needs a proof, which is nearly everything. Start it, then confirm the port.</p>
      </div>

      <div className="border-l-2 border-[var(--color-accent)] pl-4 my-6">
        <p className="font-mono text-sm text-[var(--color-accent)] mb-1">Snag: &quot;Custom error: N&quot; from the node</p>
        <p className="text-[var(--color-muted)]">The node sends a numeric code. The number can change between node versions, so look it up by name in Midnight&apos;s node error codes page instead of memorizing it. Two you may meet: a DUST double spend (two wallet instances on one seed) and a DUST validity window error (your computer&apos;s clock is out of sync with the chain).</p>
      </div>

      <div className="border-l-2 border-[var(--color-accent)] pl-4 my-6">
        <p className="font-mono text-sm text-[var(--color-accent)] mb-1">Snag: sync never finishes, and the wallet prints errors repeatedly</p>
        <p className="text-[var(--color-muted)]">Check the indexer WebSocket URL in your config. If the wallet can&apos;t reach the indexer it can&apos;t apply new DUST events, and a transaction built in that state will be rejected.</p>
      </div>

      <div className="border-l-2 border-[var(--color-accent)] pl-4 my-6">
        <p className="font-mono text-sm text-[var(--color-accent)] mb-1">Snag: &quot;Version mismatch&quot;</p>
        <p className="text-[var(--color-muted)]">Compiler, runtime, Midnight.js and proof server versions must be a matched set. Use the compatibility matrix, and don&apos;t mix versions from different tutorials.</p>
      </div>

      <h2 className="font-display text-2xl mt-12 mb-4">A debugging order that works</h2>

      <ol className="list-decimal pl-6 mb-6 space-y-2 text-[var(--color-muted)]"><li>Does it <strong className="text-[var(--color-text)]">compile</strong>? Fix disclosure errors first.</li><li>Does it <strong className="text-[var(--color-text)]">pass locally</strong> (Module 10&apos;s fast tests)? If not, your logic is wrong, not the network.</li><li>Is the <strong className="text-[var(--color-text)]">proof server</strong> up, with the right version and port?</li><li>Is the <strong className="text-[var(--color-text)]">wallet</strong> synced and funded with DUST?</li><li>Only then suspect the node.</li></ol>

      <div className="mt-16 pt-8 border-t border-[var(--color-surface)]">
        <Link href="/curriculum/wallets-and-sdk" className="font-mono text-sm text-[var(--color-accent)]">
          Next: Module 12 — Wallets and the SDK →
        </Link>
      </div>
    </main>
  );
}
