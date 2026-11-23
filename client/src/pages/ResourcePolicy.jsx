import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function ResourcePolicy() {
  return (
    <main className="page-shell policy-page">
      <Link className="back-link" to="/"><ArrowLeft size={16} /> Back home</Link>
      <header className="page-intro policy-intro">
        <span className="eyebrow">Clear, respectful, transparent</span>
        <h1>Resource policy<span className="accent">.</span></h1>
        <p>How this library links to third-party learning resources and handles ownership or removal concerns.</p>
      </header>

      <div className="policy-content">
        <section className="policy-section">
          <h2>About this library</h2>
          <p>TECHSLOT Resource Hub is an independently curated discovery library. Some listings link to documentation, courses, tools, or other resources published by third parties. A listing is provided to help people find a resource; it is not a claim that TECHSLOT created or owns that third-party material.</p>
        </section>

        <section className="policy-section">
          <h2>Ownership and affiliation</h2>
          <p>Third-party content, names, logos, and trademarks belong to their respective owners. Unless a listing clearly says otherwise, TECHSLOT is not affiliated with, sponsored by, or endorsed by the external provider. Resource descriptions are for discovery and do not replace the provider&apos;s own information.</p>
        </section>

        <section className="policy-section">
          <h2>Free access does not mean unrestricted reuse</h2>
          <p>A resource being free to access does not automatically grant permission to copy, redistribute, modify, or use it commercially. Follow the provider&apos;s terms, license, attribution requirements, and account rules. Availability and pricing can change, so check the official source before using a resource.</p>
        </section>

        <section className="policy-section">
          <h2>External links</h2>
          <p>External websites are operated by their respective providers. TECHSLOT does not control their content, privacy practices, security, or availability, and links may be updated or removed if they stop working or no longer fit the library.</p>
        </section>

        <section className="policy-section">
          <h2>Rights, corrections, or removal requests</h2>
          <p>If you own or represent content listed here and have a concern, send us the resource URL, the specific material in question, and how we can verify your request. We will review it and may correct or remove the listing while the issue is being resolved.</p>
          <a className="policy-contact" href="https://www.instagram.com/techslot_dev/" target="_blank" rel="noreferrer">Contact TECHSLOT on Instagram <ArrowUpRight size={15} /></a>
        </section>

        <p className="policy-note">This policy explains how the library is intended to work; it is not legal advice and cannot guarantee that no claim or objection will arise.</p>
      </div>
    </main>
  );
}
