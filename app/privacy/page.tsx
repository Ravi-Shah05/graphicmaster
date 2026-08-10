import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';

const sections = [
  {
    title: '1. Introduction',
    body: [
      'Jaida Pixelora ("we", "us", "our") provides embroidery digitizing, vector conversion, and related production services. This Privacy Policy explains what information we collect when you use our website or submit a project, how we use it, and the choices you have.',
      'By submitting a form, uploading artwork, or contacting us, you agree to the practices described in this policy.',
    ],
  },
  {
    title: '2. Information We Collect',
    body: [
      'Contact details you provide — such as name, company name, email address, and phone/WhatsApp number.',
      'Project files — including artwork, images, logos, and source documents you upload for digitizing, vector conversion, or data entry.',
      'Communication records — messages exchanged via our contact form, email, or WhatsApp.',
      'Basic technical data — such as browser type and general usage patterns collected automatically to keep the site running smoothly.',
    ],
  },
  {
    title: '3. How We Use Your Information',
    body: [
      'To review your project, prepare quotations, and deliver production work.',
      'To communicate with you about your project status, timelines, and quotations.',
      'To process payments through the payment methods listed on our Contact page.',
      'To improve our services and respond to support requests.',
      'We do not sell, rent, or trade your personal information to third parties.',
    ],
  },
  {
    title: '4. Artwork & File Confidentiality',
    body: [
      'Files you upload are used solely for the purpose of completing your requested project. We treat client artwork and designs as confidential and do not share them outside our production team without your consent, except where required to showcase anonymized work with your prior approval.',
    ],
  },
  {
    title: '5. Payment Information',
    body: [
      'Payments are handled through third-party payment providers (such as PayPal, Stripe, Razorpay, or your bank). We do not collect or store full card numbers or banking credentials on our own servers — these are processed directly by the relevant payment provider under their own privacy and security policies.',
    ],
  },
  {
    title: '6. Data Retention',
    body: [
      'We retain project files and correspondence for as long as reasonably necessary to deliver the service, support revisions, and meet basic bookkeeping requirements. You may request deletion of your files and personal data at any time, subject to legal or accounting obligations.',
    ],
  },
  {
    title: '7. Cookies',
    body: [
      'Our website may use basic cookies or similar technologies to keep the site functional and to understand general traffic patterns. You can disable cookies through your browser settings; this may affect some site functionality.',
    ],
  },
  {
    title: '8. Your Rights',
    body: [
      'Depending on your location, you may have the right to access, correct, or request deletion of your personal information. To exercise these rights, contact us using the details below.',
    ],
  },
  {
    title: '9. Changes to This Policy',
    body: [
      'We may update this Privacy Policy from time to time to reflect changes in our practices. The "Last updated" date below indicates the most recent revision.',
    ],
  },
  {
    title: '10. Contact Us',
    body: [
      'Questions about this Privacy Policy can be sent to support@jaidapixelora.com, or via WhatsApp at +91 99130 79900.',
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        <section className="py-14 md:py-24 px-6 md:px-10 border-b border-white/10">
          <div className="max-w-4xl mx-auto">
            <span className="text-gold text-xs font-black uppercase tracking-[0.4em] mb-4 block italic">Legal</span>
            <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-6 font-display">
              Privacy<br /><span className="text-white/20">Policy.</span>
            </h1>
            <p className="text-sm text-white/30 uppercase tracking-widest font-black">Last updated: August 10, 2026</p>
          </div>
        </section>

        <section className="py-14 md:py-24 px-6 md:px-10">
          <div className="max-w-4xl mx-auto space-y-12">
            {sections.map((section) => (
              <div key={section.title}>
                <h2 className="text-2xl font-black uppercase tracking-tight mb-4 font-display">{section.title}</h2>
                <div className="space-y-3">
                  {section.body.map((paragraph, i) => (
                    <p key={i} className="text-white/50 leading-relaxed font-light">{paragraph}</p>
                  ))}
                </div>
              </div>
            ))}

            <p className="text-white/30 text-sm font-light">
              See also our <Link href="/terms" className="text-gold hover:underline">Terms of Service</Link>.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
