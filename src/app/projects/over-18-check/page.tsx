import Link from "next/link";


export default function Over18Check() {
  return (
    <main className="academy-pattern px-8 md:px-24 py-16 max-w-2xl">
      <Link href="/projects" className="font-mono text-sm text-[var(--color-muted)] hover:text-[var(--color-text)]">
        ← back to projects
      </Link>

      <p className="font-mono text-sm text-[var(--color-accent)] uppercase tracking-widest mt-8 mb-2">
        Project 05
      </p>

      <h1 className="font-display text-4xl mb-10">Over-18 Check</h1>

      <p className="text-[var(--color-muted)] mb-8">
        Prove you&apos;re an adult without showing your birth year. This is <span className="redact" tabIndex={0}>selective disclosure</span>, the idea this whole chain is built around.
      </p>

      <p className="text-[var(--color-muted)] mb-6">
        <strong className="text-[var(--color-text)]">New idea:</strong> selective disclosure with a trusted issuer. <strong className="text-[var(--color-text)]">Before you start:</strong> Modules 07 to 10, and Projects 02 to 04.
      </p>

      <h2 className="font-display text-2xl mt-12 mb-4">The problem with doing it naively</h2>

      <p className="text-[var(--color-muted)] mb-6">
        If a user just types their own birth year into a witness, they can lie. A proof that &quot;my claimed year is early enough&quot; proves nothing about the truth. So this project has two roles:
      </p>

      <ul className="list-disc pl-6 mb-6 space-y-2 text-[var(--color-muted)]"><li><strong className="text-[var(--color-text)]">The issuer</strong> (a trusted authority) records a <strong className="text-[var(--color-text)]">commitment</strong> to each person&apos;s birth year.</li><li><strong className="text-[var(--color-text)]">The user</strong> later proves, inside a circuit, that the committed year makes them an adult, <strong className="text-[var(--color-text)]">without revealing the year</strong>.</li></ul>

      <h2 className="font-display text-2xl mt-12 mb-4">The contract</h2>

      <pre className="font-mono text-xs bg-[var(--color-surface)] p-4 rounded-md overflow-x-auto mb-6 leading-relaxed"><code>{`pragma language_version 0.28;

import CompactStandardLibrary;

export sealed ledger issuerHash: Bytes<32>;
export sealed ledger latestBirthYear: Uint<16>;
export ledger credentials: Map<Bytes<32>, Bytes<32>>;
export ledger verifiedAdults: Map<Bytes<32>, Bytes<32>>;

witness issuerKey(): Bytes<32>;
witness userKey(): Bytes<32>;
witness birthYear(): Uint<16>;
witness salt(): Bytes<32>;

constructor(issuer: Bytes<32>, latest: Uint<16>) {
  issuerHash = disclose(persistentHash<Bytes<32>>(issuer));
  latestBirthYear = disclose(latest);   // e.g. 2008 means "18 or older"
}

circuit idOf(key: Bytes<32>): Bytes<32> {
  return persistentHash<Vector<2, Bytes<32>>>([kernel.self().bytes, key]);
}

// The issuer records a commitment to someone's birth year.
export circuit issue(userId: Bytes<32>, commitment: Bytes<32>): [] {
  assert(persistentHash<Bytes<32>>(issuerKey()) == issuerHash, "Not the issuer");
  credentials.insert(disclose(userId), disclose(commitment));
}

// The user proves they're an adult. The year never leaves their device.
export circuit proveAdult(): [] {
  const me = disclose(idOf(userKey()));
  assert(credentials.member(me), "No credential issued");
  assert(
    credentials.lookup(me) == persistentCommit<Uint<16>>(birthYear(), salt()),
    "Credential does not match"
  );
  assert(birthYear() <= latestBirthYear, "Not old enough");
  verifiedAdults.insert(me, credentials.lookup(me));
}`}</code></pre>

      {/* **Note:** `issue` takes the user's public ID and commitment as arguments, so the issuer computes the commitment off-chain (it knows the birth year and a salt it hands to the user). Check how your toolchain wants those `disclose()` calls placed, and compile before publishing. */}

      <h2 className="font-display text-2xl mt-12 mb-4">What a verifier learns</h2>

      <p className="text-[var(--color-muted)] mb-6">
        Anyone can read <code className="font-mono text-sm text-[var(--color-text)]">{"verifiedAdults"}</code> and see that a pseudonym passed the check. They learn <strong className="text-[var(--color-text)]">only</strong> that: not the birth year, not the exact age, not who the person is.
      </p>

      <h2 className="font-display text-2xl mt-12 mb-4">Tests</h2>

      <ol className="list-decimal pl-6 mb-6 space-y-2 text-[var(--color-muted)]"><li><strong className="text-[var(--color-text)]">Issue and prove:</strong> the issuer records a commitment for someone born in <code className="font-mono text-sm text-[var(--color-text)]">{"2000"}</code>. They call <code className="font-mono text-sm text-[var(--color-text)]">{"proveAdult"}</code> and appear in <code className="font-mono text-sm text-[var(--color-text)]">{"verifiedAdults"}</code>.</li><li><strong className="text-[var(--color-text)]">Too young:</strong> commitment for <code className="font-mono text-sm text-[var(--color-text)]">{"2015"}</code>. <code className="font-mono text-sm text-[var(--color-text)]">{"proveAdult"}</code> must fail with <code className="font-mono text-sm text-[var(--color-text)]">{"Not old enough"}</code>.</li><li><strong className="text-[var(--color-text)]">No credential:</strong> a user the issuer never recorded fails with <code className="font-mono text-sm text-[var(--color-text)]">{"No credential issued"}</code>.</li><li><strong className="text-[var(--color-text)]">Wrong issuer:</strong> a different issuer key fails with <code className="font-mono text-sm text-[var(--color-text)]">{"Not the issuer"}</code>.</li><li><strong className="text-[var(--color-text)]">Privacy check:</strong> nowhere on the ledger does the birth year appear.</li></ol>

      <h2 className="font-display text-2xl mt-12 mb-4">Be honest about the limits</h2>

      <ul className="list-disc pl-6 mb-6 space-y-2 text-[var(--color-muted)]"><li><strong className="text-[var(--color-text)]">Trust moved, it didn&apos;t disappear.</strong> You still trust the issuer to record true birth years. The chain proves the claim matches what the issuer recorded, not that the issuer was right.</li><li><strong className="text-[var(--color-text)]">A claim lasts.</strong> The threshold year is fixed at deployment, because this version has no trusted clock. A real system needs a plan for time.</li><li><strong className="text-[var(--color-text)]">The ID is a pseudonym.</strong> If the issuer also knows who is behind it, they can link the two.</li></ul>

      <h2 className="font-display text-2xl mt-12 mb-4">Make it yours</h2>

      <ul className="list-disc pl-6 mb-6 space-y-2 text-[var(--color-muted)]"><li>Support several thresholds (13, 16, 18, 21) as separate checks.</li><li>Add expiry to credentials.</li><li>Let the issuer revoke one.</li></ul>

      <h2 className="font-display text-2xl mt-12 mb-4">What you learned</h2>

      <p className="text-[var(--color-muted)] mb-6">
        You can prove a fact about private data, such as &quot;old enough&quot;, without revealing the data. Combined with a trusted issuer, that&apos;s selective disclosure, and it&apos;s the model behind private identity on Midnight.
      </p>

      <p className="text-[var(--color-muted)] mb-6">
        That&apos;s all five projects. Next: read the <strong className="text-[var(--color-text)]">Glossary</strong>, watch the <strong className="text-[var(--color-text)]">Videos</strong>, and pick something of your own to build.
      </p>

      <div className="mt-16 pt-8 border-t border-[var(--color-surface)]">
        <Link href="/glossary" className="font-mono text-sm text-[var(--color-accent)]">
          Go to Glossary →
        </Link>
      </div>
    </main>
  );
}
