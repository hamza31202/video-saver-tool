import Reveal from "@/components/Reveal";

export const metadata = {
  title: "Terms of Use",
  description: "Video Saver terms: only download videos you own or have rights to; no social-media ripping; service provided as-is.",
};

export default function TermsPage() {
  return (
    <section className="page-hero">
      <div className="wrap prose">
        <span className="eyebrow">Terms</span>
        <h1>Terms of Use</h1>
        <p>By using Video Saver you agree to these terms. They are short and written in plain language.</p>
        <Reveal>
          <h2>Only download videos you have rights to</h2>
          <p>
            Video Saver is provided for saving videos you own or have explicit permission to
            download — such as your own recordings, videos from your own website, or files shared
            with you for that purpose. You are responsible for making sure you have the right to
            download and use any video you save with this tool.
          </p>
          <h2>No social-media ripping</h2>
          <p>
            This tool does not download videos from Facebook, TikTok, Instagram, YouTube or other
            platforms, and you must not use it to circumvent any platform's terms of service,
            technical protection measures or copyright restrictions.
          </p>
          <h2>Acceptable use</h2>
          <ul>
            <li>Do not use the tool for unlawful purposes or to infringe anyone's rights.</li>
            <li>Do not attempt to disrupt, overload or reverse-engineer the service.</li>
            <li>Respect the terms of any server you download your files from.</li>
          </ul>
          <h2>Service provided as-is</h2>
          <p>
            Video Saver is a free browser tool provided without warranties. Downloads depend on
            your browser, your connection and the hosting server of your file; some servers block
            in-browser downloads, in which case the tool opens the direct link for manual saving.
            We are not liable for lost files or failed downloads — always keep your originals.
          </p>
          <h2>Changes</h2>
          <p>These terms may be updated; the current version will always be on this page.</p>
        </Reveal>
      </div>
    </section>
  );
}
