import { useEffect } from 'react';

let hydrated = false;
export const useIsHydrated = () => {
  useEffect(() => {
    hydrated = true;
  }, []);

  return hydrated;
};
