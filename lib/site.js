export const SITE = {
  name: "Video Saver",
  tagline: "Download Your Own Videos",
  // Placeholder until the Netlify URL is final — update on deploy.
  url: "https://video-saver-tool.netlify.app",
  description:
    "Save your own videos from a direct MP4, WebM or MOV link, or upload your video and download a copy in original, 720p or 480p quality. Free, private and entirely in your browser.",
};

export const NAV = [
  { href: "/", label: "Tool" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/formats", label: "Formats" },
  { href: "/faq", label: "FAQ" },
];

export const FAQS = [
  {
    q: "What videos can I download with Video Saver?",
    a: "Only videos you own or have the rights to save — for example a video hosted on your own website, a direct file link from your cloud storage or camera backup, or a file you upload from your device. Video Saver does not download from Facebook, TikTok, Instagram, YouTube or any other social-media page.",
  },
  {
    q: "What is a direct video link?",
    a: "A direct link points straight to the video file itself and ends in .mp4, .webm, .mov or .m4v — for example https://your-site.com/videos/my-clip.mp4. A link to a web page that merely contains a video player will not work.",
  },
  {
    q: "Why did my download open in a new tab instead of saving?",
    a: "Some servers block other websites from fetching their files (a browser security rule called CORS). When that happens, Video Saver opens the direct link so you can save it with right-click → Save video as. The file is the same either way.",
  },
  {
    q: "Are my videos uploaded to a server?",
    a: "No. Everything happens in your browser. Uploaded files never leave your device, quality conversion runs locally, and recent links are stored only in your browser's local storage.",
  },
  {
    q: "What quality options are there for uploaded videos?",
    a: "You can download an exact copy of the original file, or re-encode to 720p or 480p WebM to make the file smaller for sharing. Re-encoding happens in real time in your browser, so a one-minute video takes about a minute, and it needs a browser with MediaRecorder support such as Chrome or Edge.",
  },
  {
    q: "Is Video Saver free?",
    a: "Yes — no account, no watermark and no limits from our side. Your browser and internet connection are the only limits.",
  },
];
