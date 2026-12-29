import { usePrivacyViewModel } from '../viewModels/usePrivacyViewModel';

export const PrivacyNotice = () => {
  const { settings } = usePrivacyViewModel();
  const name = settings?.businessName ?? 'This business';
  const sections = [
    ['What we collect', 'Your name, mobile number, email if you give it, the court and time you book, and your payment screenshot.'],
    ['Why we collect it', 'To hold your slot, check your payment and contact you about your booking. We do not sell it or use it for advertising.'],
    ['Who can see it', `${name} and the service providers that host this website and its data.`],
    ['Map on our home page', 'The map comes from Google. When it loads, Google may receive your IP address and use cookies under its own privacy policy.'],
    ['How long we keep it', 'Only as long as needed for the booking and the business records the law requires.'],
    ['Your rights', `Under the Data Privacy Act of 2012 you may ask to see, correct or delete your data. Contact ${settings?.email ?? 'us'} or ${settings?.phone ?? ''}.`],
  ];
  return (
    <section className="wrap mt-14 mb-24 max-w-2xl">
      <h1 className="text-4xl md:text-5xl">Privacy Notice</h1>
      {sections.map(([title, text]) => (
        <div key={title} className="mt-6">
          <h2 className="text-lg">{title}</h2>
          <p className="mt-1">{text}</p>
        </div>
      ))}
    </section>
  );
};
