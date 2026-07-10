import PageHero from "@/components/PageHero";

export const metadata = {
  title: "Cookie Policy — PhotoVault",
  description: "What PhotoVault stores in your browser, and why it's very little.",
};

const SECTIONS = [
  {
    title: "1. The Short Version",
    body: `PhotoVault does not use advertising or tracking cookies. There's no ad network, no
    analytics suite, and no cross-site tracking pixel anywhere in the app.`,
  },
  {
    title: "2. What We Actually Store",
    body: `The app may keep small pieces of functional state in your browser — for example, which
    gallery tab you last had open — purely so the interface feels responsive. This is local UI
    state, not a tracking identifier, and it is never sent to a server or shared with anyone.`,
  },
  {
    title: "3. Cloudinary's Own Cookies",
    body: `Photos and videos are streamed directly from Cloudinary's CDN. Cloudinary may set its
    own infrastructure cookies as part of delivering that content quickly and reliably; those are
    governed by Cloudinary's policies, not ours.`,
  },
  {
    title: "4. No Advertising, No Analytics",
    body: `We don't run Google Analytics, Meta Pixel, or any similar script. Nothing here profiles
    you across sites or builds an advertising identifier.`,
  },
  {
    title: "5. Managing Storage",
    body: `Because nothing here is a tracking cookie, there's nothing to "opt out" of in the usual
    sense — clearing your browser's local storage for this site simply resets your UI preferences
    back to default.`,
  },
  {
    title: "6. Changes to This Policy",
    body: `If that ever changes — say, a future feature needs a new kind of local storage — this
    page will be updated with a new "last updated" date before it ships.`,
  },
  {
    title: "7. Contact",
    body: `Questions about cookies or local storage can be sent to support@photovault.app.`,
  },
];

export default function CookiePolicyPage() {
  return (
    <main className="min-h-screen bg-[#f0f7fa]">
      <PageHero
        eyebrow="Legal"
        title="Cookie Policy"
        subtitle="No ad trackers, no analytics pixels — just the bare minimum to keep the UI feeling right."
        meta="Last updated: June 23, 2026"
      />

      <div className="max-w-3xl mx-auto px-6 py-16">
        <div className="space-y-10">
          {SECTIONS.map(({ title, body }) => (
            <section key={title}>
              <h2 className="text-xl font-bold text-[#193f6e] mb-3">{title}</h2>
              <p className="text-[clamp(16px,1.6vw,18px)] leading-[1.8] text-[#475569]">{body}</p>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
