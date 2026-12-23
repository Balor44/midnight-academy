import Link from "next/link";


export default function PseudonymousBoard() {
  return (
    <main className="academy-pattern px-8 md:px-24 py-16 max-w-2xl">
      <Link href="/projects" className="font-mono text-sm text-[var(--color-muted)] hover:text-[var(--color-text)]">
        ← back to projects
      </Link>

      <p className="font-mono text-sm text-[var(--color-accent)] uppercase tracking-widest mt-8 mb-2">
        Project 04
      </p>

      <h1 className="font-display text-4xl mb-10">Pseudonymous Board</h1>

      <p className="text-[var(--color-muted)] mb-8">
        A message board where nobody posts under a wallet address or a real name. Each person has a stable pseudonym derived from a <span className="redact" tabIndex={0}>secret key</span>, so their posts link together but never to who they are.
      </p>

      <p className="text-[var(--color-muted)] mb-6">
        <strong className="text-[var(--color-text)]">New idea:</strong> identity without revealing who you are (and its limits). <strong className="text-[var(--color-text)]">Before you start:</strong> Modules 07 and 08, and Project 03.
      </p>

      <h2 className="font-display text-2xl mt-12 mb-4">The contract</h2>

      <pre className="font-mono text-xs bg-[var(--color-surface)] p-4 rounded-md overflow-x-auto mb-6 leading-relaxed"><code>{`pragma language_version 0.28;

import CompactStandardLibrary;

export ledger posts: Map<Bytes<32>, Opaque<"string">>;
export ledger postCount: Counter;

witness secretKey(): Bytes<32>;

circuit pseudonym(key: Bytes<32>): Bytes<32> {
  return persistentHash<Vector<3, Bytes<32>>>([
    pad(32, "board:pseudonym:"), kernel.self().bytes, key
  ]);
}

export circuit post(text: Opaque<"string">): [] {
  const me = disclose(pseudonym(secretKey()));
  posts.insert(me, disclose(text));
  postCount.increment(1);
}`}</code></pre>

      <h2 className="font-display text-2xl mt-12 mb-4">Why it&apos;s unlinkable</h2>

      <p className="text-[var(--color-muted)] mb-6">
        The pseudonym is a hash of three things: a <strong className="text-[var(--color-text)]">purpose label</strong>, <strong className="text-[var(--color-text)]">this contract&apos;s address</strong>, and <strong className="text-[var(--color-text)]">your secret key</strong>. Change any of them and you get a completely different value. So:
      </p>

      <ul className="list-disc pl-6 mb-6 space-y-2 text-[var(--color-muted)]"><li>The same person has the same pseudonym on this board every time.</li><li>The same person has a <strong className="text-[var(--color-text)]">different</strong> pseudonym on another contract, even with the same key. Nobody can match your activity across apps. This is called domain separation.</li><li>Nobody can work backwards from a pseudonym to your key.</li></ul>

      <h2 className="font-display text-2xl mt-12 mb-4">Tests</h2>

      <ol className="list-decimal pl-6 mb-6 space-y-2 text-[var(--color-muted)]"><li><strong className="text-[var(--color-text)]">Same key, same pseudonym:</strong> post twice from one private state. Both posts should be under one pseudonym key (this version overwrites, so decide whether to use a counter in the key to allow many posts).</li><li><strong className="text-[var(--color-text)]">Different keys, different pseudonyms.</strong></li><li><strong className="text-[var(--color-text)]">Privacy check:</strong> read the ledger. No secret key, no wallet address, only pseudonyms and text.</li></ol>

      <h2 className="font-display text-2xl mt-12 mb-4">Be honest about the limits</h2>

      <p className="text-[var(--color-muted)] mb-6">
        This is <strong className="text-[var(--color-text)]">pseudonymous</strong>, not anonymous. Anyone can see that one pseudonym made several posts. The <strong className="text-[var(--color-text)]">public</strong> parts also leak: the fee payer&apos;s activity, timing, and which circuit was called. Real anonymity (proving you&apos;re &quot;one of the members&quot; without saying which) needs a membership tree, which is beyond this project. Say this clearly to your readers.
      </p>

      <h2 className="font-display text-2xl mt-12 mb-4">Make it yours</h2>

      <ul className="list-disc pl-6 mb-6 space-y-2 text-[var(--color-muted)]"><li>Allow multiple posts per pseudonym (hint: key a map on the pseudonym plus a counter).</li><li>Add a member list so only registered pseudonyms can post.</li></ul>

      <h2 className="font-display text-2xl mt-12 mb-4">What you learned</h2>

      <p className="text-[var(--color-muted)] mb-6">
        You can give people a durable identity that doesn&apos;t expose who they are, and keep identities unlinkable across apps. You also learned to describe privacy accurately: what&apos;s hidden, what isn&apos;t.
      </p>

      <div className="mt-16 pt-8 border-t border-[var(--color-surface)]">
        <Link href="/projects/over-18-check" className="font-mono text-sm text-[var(--color-accent)]">
          Next project: Over-18 Check →
        </Link>
      </div>
    </main>
  );
}
