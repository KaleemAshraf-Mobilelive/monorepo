'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useSignupWizard } from '@features/auth/hooks/useSignupWizard';
import { useSignupForm } from '@features/auth/hooks/useSignupForm';
import { AUTH_ROUTES } from '@features/auth/constants/auth.constants';
import { Button } from '@shared/components/ui/Button';

const TERMS_AND_CONDITIONS = `
TERMS AND CONDITIONS

Last updated: February 2026

1. AGREEMENT TO TERMS

By accessing and using the Kal AI platform ("Service"), you agree to be bound by these Terms and Conditions ("Terms"). If you do not agree to all the terms and conditions, you must not access or use the Service.

2. USE OF SERVICE

The Kal AI platform provides real estate quality inspection and management tools. You agree to use the Service only for lawful purposes and in accordance with these Terms.

3. USER ACCOUNTS

You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. You agree to notify us immediately of any unauthorized use.

4. INTELLECTUAL PROPERTY

The Service and its original content, features, and functionality are owned by Kal AI and are protected by international copyright, trademark, patent, trade secret, and other intellectual property laws.

5. DATA PRIVACY

Your use of the Service is also governed by our Privacy Policy. By using the Service, you consent to the collection and use of information as described in our Privacy Policy.

6. LIMITATION OF LIABILITY

In no event shall Kal AI, its directors, employees, partners, agents, suppliers, or affiliates be liable for any indirect, incidental, special, consequential, or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses.

7. TERMINATION

We may terminate or suspend your account and access to the Service immediately, without prior notice or liability, for any reason, including breach of these Terms.

8. GOVERNING LAW

These Terms shall be governed by and construed in accordance with the laws of Canada, without regard to its conflict of law provisions.

9. CHANGES TO TERMS

We reserve the right to modify or replace these Terms at any time. It is your responsibility to review these Terms periodically for changes.

10. CONTACT US

If you have any questions about these Terms, please contact us at support@hellokal.ai.
`.trim();

export function SignupStepThree() {
  const router = useRouter();
  const store = useSignupWizard();
  const { submitSignup, isSubmitting, error } = useSignupForm();
  const [hasScrolledToBottom, setHasScrolledToBottom] = useState(false);

  const handleBack = () => {
    store.setCurrentStep(2);
    router.push(AUTH_ROUTES.SIGNUP_STEP_2);
  };

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const isAtBottom = el.scrollHeight - el.scrollTop - el.clientHeight < 20;
    if (isAtBottom) {
      setHasScrolledToBottom(true);
    }
  };

  const handleDone = async () => {
    store.markStepCompleted(3);
    await submitSignup();
  };

  return (
    <div className="w-full">
      <h1 className="mb-6 text-2xl font-semibold text-gray-900">Terms &amp; conditions</h1>

      {/* Scrollable T&C content */}
      <div
        className="mb-6 h-[500px] overflow-y-auto rounded-lg bg-gray-100 p-6 text-sm text-gray-700"
        onScroll={handleScroll}
      >
        <pre className="whitespace-pre-wrap font-sans">{TERMS_AND_CONDITIONS}</pre>
      </div>

      {error && (
        <div className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-600" role="alert">
          {error}
        </div>
      )}

      <div className="flex justify-between">
        <Button type="button" variant="secondary" onClick={handleBack} disabled={isSubmitting}>
          &lt; Back
        </Button>
        <Button
          type="button"
          onClick={handleDone}
          isLoading={isSubmitting}
          disabled={isSubmitting}
        >
          Done
        </Button>
      </div>
    </div>
  );
}
