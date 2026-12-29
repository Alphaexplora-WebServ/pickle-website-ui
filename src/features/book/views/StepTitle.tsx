export const StepTitle = ({ step, title, id }: { step: number; title: string; id: string }) => (
  <h2 id={id} className="flex items-center gap-3 text-base md:text-lg">
    <span className="grid size-7 place-items-center rounded-full border border-aqua/40 text-sm">{step}</span>{title}
  </h2>
);
