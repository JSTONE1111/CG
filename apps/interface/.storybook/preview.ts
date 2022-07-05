import { theme } from '@commongood/interface/theme';
import { RouterContext } from "next/dist/shared/lib/router-context";

export const parameters = {
  chakra: {
    theme,
  },
  nextRouter: {
    Provider: RouterContext.Provider,
  },
};
