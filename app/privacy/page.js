import Reveal from "@/components/Reveal";

export const metadata = {
  title: "Privacy Policy",
  description: "Video Saver privacy policy: videos are processed entirely in your browser, nothing is uploaded, and recent links stay in local storage.",
};

export default function PrivacyPage() {
  return (
    <section className="page-hero">
      <div className="wrap prose">
        <span className="eyebrow">Privacy</span>
        <h1>Privacy Policy</h1>
        <p>Video Saver is designed so your videos never pass through our hands. This page explains exactly what happens to your data.</p>
        <Reveal>
          <h2>Your videos stay on your device</h2>
          <p>
            When you paste a direct link, your browser fetches the file directly from the server
            that hosts it. When you upload a video, the file is read locally and any quality
            conversion happens inside your browser. We operate no upload server and receive no
            copies of your videos.
          </p>
          <h2>Recent links history</h2>
          <p>
            The tool remembers your most recent links in your browser's local storage so you can
            re-download a backup quickly. This data never leaves your device, is not shared with
            anyone, and can be removed at any time with the “Clear history” button or by clearing
            your browser data.
          </p>
          <h2>No accounts, no tracking</h2>
          <p>
            Video Saver has no sign-up, no advertising trackers and no analytics cookies. Standard
            hosting logs from the website provider (such as IP address and browser type) may exist
            for security purposes, as with any website.
          </p>
          <h2>Third-party servers</h2>
          <p>
            Downloading from a direct link connects your browser to that link's hosting server,
            which will see your IP address — the same as opening the link normally. Only use links
            from sources you trust.
          </p>
          <h2>Changes</h2>
          <p>If this policy changes, the updated version will be published on this page.</p>
        </Reveal>
      </div>
    </section>
  );
}
