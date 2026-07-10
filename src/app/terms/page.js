import PageHero from "@/components/PageHero";

export const metadata = {
  title: "Terms of Service — PhotoVault",
  description: "The terms and conditions governing your use of PhotoVault.",
};

const SECTIONS = [
  {
    title: "1. Acceptance of Terms",
    body: `By creating an account or otherwise using PhotoVault ("the Service"), you agree to be
    bound by these Terms of Service. If you do not agree to these terms, please do not use the
    Service.`,
  },
  {
    title: "2. Description of Service",
    body: `PhotoVault lets you upload, organize into folders, and view your own photos and videos
    in a private gallery backed by your connected cloud storage provider. The Service is provided
    "as is" and may change, expand, or be discontinued at any time without prior notice.`,
  },
  {
    title: "3. Your Account",
    body: `You are responsible for maintaining the confidentiality of your account credentials and
    for all activity that occurs under your account. Notify us immediately if you suspect any
    unauthorized use of your account.`,
  },
  {
    title: "4. Your Content",
    body: `You retain full ownership of every photo and video you upload ("Your Content"). We do
    not scan, analyse, or sell Your Content, and we do not claim any rights to it beyond what is
    strictly necessary to store and display it back to you through the Service. You are solely
    responsible for the legality of Your Content and for having the rights to upload it.`,
  },
  {
    title: "5. Acceptable Use",
    body: `You agree not to use the Service to store or distribute content that is unlawful,
    infringing, or harmful, and not to attempt to disrupt, reverse-engineer, or gain unauthorized
    access to the Service or other users' data.`,
  },
  {
    title: "6. Storage & Third-Party Services",
    body: `Media is stored using your own connected Cloudinary account. PhotoVault acts only as an
    interface to organize and view that media — the underlying storage relationship, quotas, and
    terms are governed by your agreement with the storage provider, not by us.`,
  },
  {
    title: "7. Termination",
    body: `You may stop using the Service at any time. We may suspend or terminate access to the
    Service if these Terms are violated. Termination does not delete Your Content from your own
    connected storage provider.`,
  },
  {
    title: "8. Disclaimer & Limitation of Liability",
    body: `The Service is provided without warranties of any kind, express or implied. To the
    fullest extent permitted by law, PhotoVault is not liable for any indirect, incidental, or
    consequential damages, including loss of data, arising from your use of the Service.`,
  },
  {
    title: "9. Changes to These Terms",
    body: `We may update these Terms from time to time. Continued use of the Service after changes
    are posted constitutes acceptance of the revised Terms.`,
  },
  {
    title: "10. Contact",
    body: `Questions about these Terms can be sent to support@photovault.app.`,
  },
];

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[#f0f7fa]">
      <PageHero
        eyebrow="Legal"
        title="Terms of Service"
        subtitle="The ground rules for using PhotoVault — written in plain language, not legalese."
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
