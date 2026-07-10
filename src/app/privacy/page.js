import PageHero from "@/components/PageHero";

export const metadata = {
  title: "Privacy Policy — PhotoVault",
  description: "How PhotoVault handles (and doesn't handle) your data.",
};

const SECTIONS = [
  {
    title: "1. The Short Version",
    body: `PhotoVault doesn't track you, doesn't run analytics, doesn't sell data, and doesn't
    have a database of its own. Your photos and videos live in your own connected Cloudinary
    account — we never see, scan, or analyse them.`,
  },
  {
    title: "2. What We Don't Collect",
    body: `We don't use advertising pixels, analytics scripts, or third-party trackers. There is
    no user account system, so there's no profile, email list, or behavioural data being built
    on you anywhere in the Service.`,
  },
  {
    title: "3. What Actually Gets Stored",
    body: `Every photo or video you upload is sent straight to your own Cloudinary account via a
    secure server-side route. PhotoVault's server only ever holds the credentials needed to talk
    to Cloudinary on your behalf — it does not keep a separate copy of Your Content.`,
  },
  {
    title: "4. How Media Is Delivered",
    body: `When you browse your gallery, images and videos are streamed directly from
    Cloudinary's CDN using the secure URL Cloudinary issues for each asset. That request goes
    from your browser to Cloudinary, not through any PhotoVault analytics layer.`,
  },
  {
    title: "5. Cookies",
    body: `PhotoVault does not set advertising or tracking cookies. Any storage used is strictly
    functional (for example, remembering UI state in your browser). See our Cookie Policy for
    details.`,
  },
  {
    title: "6. Third Parties",
    body: `The only third party in this picture is Cloudinary, which stores and serves Your
    Content under your own account and its own privacy terms. We don't share data with anyone
    else.`,
  },
  {
    title: "7. Your Control",
    body: `Because Your Content lives in your own Cloudinary account, you're always in control.
    Delete an asset and it's destroyed via Cloudinary's API immediately. Revoke the API
    credentials and PhotoVault simply loses access — nothing is held hostage.`,
  },
  {
    title: "8. Changes to This Policy",
    body: `If this policy changes, the update will be posted here with a new "last updated" date.
    We won't retroactively start collecting data without telling you first.`,
  },
  {
    title: "9. Contact",
    body: `Questions about privacy can be sent to support@photovault.app.`,
  },
];

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[#f0f7fa]">
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        subtitle="No tracking, no ad pixels, no hidden database. Here's exactly what that means."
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
