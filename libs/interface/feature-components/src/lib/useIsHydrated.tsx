import { useEffect, useState } from 'react';

let hydrated = false;
export const useIsHydrated = () => {
  const [isHydrated, setIsHydrated] = useState(hydrated);
  useEffect(() => {
    hydrated = true;
    setIsHydrated(true);
  }, []);

  return isHydrated;
};
