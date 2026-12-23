import Link from "next/link";


export default function NightDustFees() {
  return (
    <main className="academy-pattern px-8 md:px-24 py-16 max-w-2xl">
      <Link href="/curriculum" className="font-mono text-sm text-[var(--color-muted)] hover:text-[var(--color-text)]">
        ← back to curriculum
      </Link>

      <p className="font-mono text-sm text-[var(--color-accent)] uppercase tracking-widest mt-8 mb-2">
        Module 09
      </p>

      <h1 className="font-display text-4xl mb-10">NIGHT, DUST and Fees</h1>

      <p className="text-[var(--color-muted)] mb-8">
        Every transaction on Midnight pays a fee. You don&apos;t pay it in the main token. You pay it in a separate resource called <strong className="text-[var(--color-text)]">DUST</strong>, and almost every &quot;my deploy failed&quot; in the early modules traces back to not having enough of it.
      </p>

      <h2 className="font-display text-2xl mt-12 mb-4">The two-part model</h2>

      <ul className="list-disc pl-6 mb-6 space-y-2 text-[var(--color-muted)]"><li><strong className="text-[var(--color-text)]">NIGHT</strong> is the native token. You hold it, and it&apos;s unshielded (public).</li><li><strong className="text-[var(--color-text)]">DUST</strong> is the fee resource. It&apos;s <span className="redact" tabIndex={0}>shielded</span>, it <strong className="text-[var(--color-text)]">cannot be transferred</strong>, and it has no other use.</li></ul>

      <p className="text-[var(--color-muted)] mb-6">
        Holding NIGHT <strong className="text-[var(--color-text)]">generates</strong> DUST over time, like a battery charging. You pay fees by spending that DUST.
      </p>

      <h2 className="font-display text-2xl mt-12 mb-4">How DUST behaves</h2>

      <ul className="list-disc pl-6 mb-6 space-y-2 text-[var(--color-muted)]"><li><strong className="text-[var(--color-text)]">It&apos;s computed from time.</strong> The amount isn&apos;t stored anywhere, so every balance is &quot;how much at this moment.&quot;</li><li><strong className="text-[var(--color-text)]">It charges up to a cap.</strong> On the networks as documented in November 2026, the cap is 5 DUST per NIGHT, reached in a bit over a week. For example, 1,000 NIGHT generates about 0.008 DUST per second and caps at 5,000 DUST.</li><li><strong className="text-[var(--color-text)]">Spending NIGHT drains its DUST.</strong> If you move a NIGHT coin, the DUST it backed starts to decay at the same rate it grew. That DUST can still pay fees while it decays. New NIGHT arriving at a registered address starts charging from zero.</li><li><strong className="text-[var(--color-text)]">Fees aren&apos;t refunded.</strong> Paying a fee uses up the full declared amount.</li><li><strong className="text-[var(--color-text)]">Amounts use tiny units.</strong> 1 DUST is 10^15 SPECK, and 1 NIGHT is 10^6 STAR. Code gets these as big integers, so format before you show them.</li><li><strong className="text-[var(--color-text)]">tDUST and tNIGHT</strong> are just the names the test networks display. Same thing.</li></ul>

      <h2 className="font-display text-2xl mt-12 mb-4">Registering NIGHT to generate DUST</h2>

      <p className="text-[var(--color-muted)] mb-6">
        NIGHT doesn&apos;t generate DUST until you <strong className="text-[var(--color-text)]">register</strong> it. That&apos;s one transaction, and it doesn&apos;t consume your NIGHT. The first registration pays for itself, so a wallet with no DUST can still do it.
      </p>

      <p className="text-[var(--color-muted)] mb-6">
        On a test network the flow is: get tNIGHT from the faucet, then register it for DUST generation (in the Lace wallet, or with the Wallet SDK). Then wait for DUST to charge. A brand-new, very small NIGHT coin may take a while before it has generated enough to cover a registration fee.
      </p>

      <h2 className="font-display text-2xl mt-12 mb-4">Reading a fee before you pay</h2>

      <p className="text-[var(--color-muted)] mb-6">
        Don&apos;t hard-code fee numbers. The fee depends on the transaction&apos;s size and cost, and on a price the network adjusts every block. Ledger 9 also added a minimum fee floor, so fees rose slightly. Always ask the wallet SDK to estimate a fee against the current network settings. The SDK has calls to price a transaction, estimate the full fee including the payment, and read a balance for a future date.
      </p>

      <h2 className="font-display text-2xl mt-12 mb-4">What can go wrong</h2>

      <div className="border-l-2 border-[var(--color-accent)] pl-4 my-6">
        <p className="font-mono text-sm text-[var(--color-accent)] mb-1">Snag: &quot;Insufficient Funds: could not balance dust&quot;</p>
        <p className="text-[var(--color-muted)]">Usually one of three things: your NIGHT isn&apos;t registered, a transaction your wallet already built has locked all your DUST until it confirms, or your DUST hasn&apos;t generated enough to cover the fee yet. Register, wait for the pending transaction, or wait for the charge.</p>
      </div>

      <div className="border-l-2 border-[var(--color-accent)] pl-4 my-6">
        <p className="font-mono text-sm text-[var(--color-accent)] mb-1">Snag: two transactions fail with &quot;DustDoubleSpend&quot;</p>
        <p className="text-[var(--color-muted)]">You ran two wallet instances from the same seed. Each picked the same DUST coin. Run exactly one wallet instance per seed.</p>
      </div>

      <div className="border-l-2 border-[var(--color-accent)] pl-4 my-6">
        <p className="font-mono text-sm text-[var(--color-accent)] mb-1">Snag: submitting many transactions in a row fails</p>
        <p className="text-[var(--color-muted)]">Building a transaction <strong className="text-[var(--color-text)]">locks</strong> the DUST (and NIGHT) coins it uses until the wallet has applied the confirmation. How many transactions you can have in flight depends on how many separate coins you have, not on your total balance. Wait for each to settle, or split your NIGHT into several coins.</p>
      </div>

      <p className="text-[var(--color-muted)] mb-6">
        The full guide with working code is Midnight&apos;s &quot;Manage DUST&quot; page. The code there targets a specific Wallet SDK version, so match it to the compatibility matrix for your network.
      </p>

      <div className="mt-16 pt-8 border-t border-[var(--color-surface)]">
        <Link href="/curriculum/testing-contracts" className="font-mono text-sm text-[var(--color-accent)]">
          Next: Module 10 — Testing Your Contracts →
        </Link>
      </div>
    </main>
  );
}
