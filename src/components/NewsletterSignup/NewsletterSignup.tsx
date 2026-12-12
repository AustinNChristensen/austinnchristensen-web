import { NewsletterForm } from './NewsletterForm';

// Kit (kit.com) form ID. Set NEXT_PUBLIC_KIT_FORM_ID in Vercel to turn the
// form on. Kit sends the double opt-in email; after confirming, Kit redirects
// to /welcome (set in the form's Confirmation Email settings in Kit). Without
// an ID the form is hidden, so it never pretends to subscribe anyone.
const KIT_FORM_ID = process.env.NEXT_PUBLIC_KIT_FORM_ID;

export const newsletterEnabled = Boolean(KIT_FORM_ID);

export const NewsletterSignup = () => {
    if (!KIT_FORM_ID) return null;
    return <NewsletterForm formId={KIT_FORM_ID} />;
};
