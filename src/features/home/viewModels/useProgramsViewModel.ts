import { useState } from 'react';

/** The photo follows whichever program is in the middle of the screen or under the pointer. */
export const useProgramsViewModel = () => {
  const [active, setActive] = useState(0);
  return { active, show: setActive };
};
