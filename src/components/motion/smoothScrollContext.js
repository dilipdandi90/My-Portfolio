import { createContext, useContext } from 'react';

export const LenisContext = createContext({
  scrollTo: () => {},
});

export function useSmoothScroll() {
  return useContext(LenisContext);
}
