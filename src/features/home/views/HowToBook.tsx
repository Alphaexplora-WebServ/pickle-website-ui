const steps = [
  ['Pick your time', 'Choose a court, a date and the hours you want.'],
  ['Pay by GCash or Maya', 'Send the exact amount and attach a screenshot.'],
  ['Wait for confirmation', 'We check the payment and confirm your booking by text.'],
];

export const HowToBook = () => (
  <section className="on-dark mt-20 bg-court text-white">
    <div className="wrap py-14">
      <h2 className="text-4xl font-extrabold">How booking works</h2>
      <ol className="mt-8 grid gap-8 md:grid-cols-3">
        {steps.map(([title, text], index) => (
          <li key={title} className="border-t-2 border-white pt-4">
            <span className="font-display text-5xl font-extrabold text-ball">{index + 1}</span>
            <h3 className="mt-2 text-2xl font-bold">{title}</h3>
            <p className="mt-1 text-white/85">{text}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);
