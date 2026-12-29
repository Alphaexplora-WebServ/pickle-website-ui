/** Shared look of the day and time buttons. */
export const tile = (selected: boolean) =>
  `w-full rounded-xl border text-center transition-colors disabled:cursor-not-allowed ${selected
    ? 'border-gold bg-gold text-ink' : 'border-aqua/20 bg-paper/5 enabled:hover:border-gold disabled:border-aqua/10 disabled:bg-transparent disabled:text-paper/45'}`;
