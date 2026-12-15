import Link from "next/link";
import Reveal from "@/components/Reveal";
import { FAQS } from "@/lib/site";

export const metadata = {
  title: "FAQ",
  description: "Answers about Video Saver: direct links, CORS fallbacks, privacy, quality conversion and which videos you may download.",
};

export default function FaqPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="page-hero">
        <div className="wrap">
          <span className="eyebrow">Help</span>
          <h1>Frequently asked questions</h1>
          <p>Everything about direct links, privacy, quality options and the rights rules behind Video Saver.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="faq-list">
            {FAQS.map((f, i) => (
              <Reveal key={f.q} delay={i * 50}>
                <details className="faq-item" open={i === 0}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <div className="cta-band">
              <h2>Still ready to save your video?</h2>
              <p>The tool is free, private and takes less than a minute.</p>
              <Link href="/#tool" className="btn btn-light btn-lg">Open the tool</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
