import { AccountProvider } from './AccountContext';
import { CommonGoodsStoreProvider } from './CommonGoodsStore';
import { SafeProvider } from './SafeContext';
import { Web3Provider } from './Web3Context';

const compose = (providers: React.ElementType[]) =>
  providers.reduce((Prev, Curr) => ({ children }) => {
    const comp = Prev ? (
      <Prev>
        <Curr>{children}</Curr>
      </Prev>
    ) : (
      <Curr>{children}</Curr>
    );
    return comp;
  });

export const Provider = compose([
  CommonGoodsStoreProvider,
  Web3Provider,
  SafeProvider,
  AccountProvider,
]);
