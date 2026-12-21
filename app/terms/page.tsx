import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';

const sections = [
  {
    title: '1. Acceptance of Terms',
    body: [
      'By submitting a project, requesting a quotation, or using the services of Jaida Pixelora ("we", "us", "our"), you agree to the terms outlined below. If you do not agree, please do not use our services.',
    ],
  },
  {
    title: '2. Services Provided',
    body: [
      'We provide embroidery digitizing, vector conversion, logo redraw, 3D puff artwork, data entry/digitization, and related production services for print shops, e-commerce stores, and businesses.',
    ],
  },
  {
    title: '3. Quotations & Project Confirmation',
    body: [
      'All work begins with a quotation based on the files and instructions you submit. A project is only scheduled for production once you approve the quotation and any required deposit is received. Prices are quoted per project and may vary based on complexity, stitch count, format, or turnaround requirements.',
    ],
  },
  {
    title: '4. Payment Terms',
    body: [
      'We accept payment via PayPal, Visa, Mastercard, American Express, Stripe, Payoneer, Razorpay, bank/wire transfer, Google Pay, PhonePe, and Paytm — see our Contact page for full details.',
      'Payment is due as agreed at the time of quotation approval. For recurring or high-volume clients, custom billing terms may be arranged separately in writing.',
    ],
  },
  {
    title: '5. Turnaround Time',
    body: [
      'Standard turnaround is typically under 12 hours for most projects; rush requests may be accommodated for an additional fee, subject to availability. Turnaround begins once a quotation is approved and all required files/instructions are received.',
    ],
  },
  {
    title: '6. Revisions',
    body: [
      'Minor revisions related to fixing errors on our end are provided free of charge. Revisions resulting from incomplete instructions, changed specifications, or new requests may be treated as a new project and quoted accordingly.',
    ],
  },
  {
    title: '7. Intellectual Property & File Ownership',
    body: [
      'You confirm that you own or have the right to submit any artwork, logos, or files sent to us for production. Once a project is paid in full, the final production-ready files are yours to use. We may, with your permission, showcase anonymized work in our portfolio.',
    ],
  },
  {
    title: '8. Confidentiality',
    body: [
      'We treat all client files and project details as confidential and do not share them with third parties outside of completing the requested work, except with your prior consent.',
    ],
  },
  {
    title: '9. Cancellations & Refunds',
    body: [
      'Projects may be cancelled before production begins for a full refund of any deposit paid. Once production has started, refunds are assessed based on work already completed. Completed and delivered projects are non-refundable.',
    ],
  },
  {
    title: '10. Limitation of Liability',
    body: [
      'We aim for accuracy and quality on every project, but we are not liable for indirect, incidental, or consequential damages arising from the use of delivered files, including production issues on third-party machinery or software outside our control.',
    ],
  },
  {
    title: '11. Governing Law',
    body: [
      'These terms are governed by the laws of Stittsville, Canada, without regard to conflict-of-law principles. Any disputes will be subject to the jurisdiction of the courts of Stittsville, Canada.',
    ],
  },
  {
    title: '12. Changes to These Terms',
    body: [
      'We may update these Terms of Service from time to time. The "Last updated" date below reflects the most recent revision. Continued use of our services after changes constitutes acceptance of the updated terms.',
    ],
  },
  {
    title: '13. Contact Us',
    body: [
      'Questions about these Terms can be sent to support@jaidapixelora.com, or via WhatsApp at +91 99130 79900.',
    ],
  },
];

export default function TermsPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        <section className="py-14 md:py-24 px-6 md:px-10 border-b border-white/10">
          <div className="max-w-4xl mx-auto">
            <span className="text-gold text-xs font-black uppercase tracking-[0.4em] mb-4 block italic">Legal</span>
            <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-6 font-display">
              Terms of<br /><span className="text-white/20">Service.</span>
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
              See also our <Link href="/privacy" className="text-gold hover:underline">Privacy Policy</Link>.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
