import FAQAccordion from '@/components/faq/FAQAccordion';
import { faqs } from '@/data/faq';

export default function FAQPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      {/* Header */}
      <section className="space-y-3 max-w-2xl">
        <h1 className="text-5xl font-bold text-gray-900">Frequently Asked Questions</h1>
        <p className="text-xl text-gray-600">
          Find answers to common questions about PodStream, our episodes, and how to get the most out of the podcast.
        </p>
      </section>

      {/* FAQ */}
      <section className="max-w-3xl">
        <FAQAccordion items={faqs} />
      </section>

      {/* Contact CTA */}
      <section className="bg-gray-100 rounded-lg p-8 md:p-12 text-center max-w-2xl mx-auto">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Didn't find your answer?</h2>
        <p className="text-gray-600 mb-6">
          Get in touch with us directly. We'd love to hear from you!
        </p>
        <button className="bg-primary-600 text-white font-medium py-3 px-6 rounded-lg hover:bg-primary-700 transition-colors min-h-[48px]">
          Contact Us
        </button>
      </section>
    </div>
  );
}
