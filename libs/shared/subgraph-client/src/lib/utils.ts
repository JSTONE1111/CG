import { retryAsync, isTooManyTries } from 'ts-retry';
import { sdk } from './sdk';

export async function waitForBlock(
  expectedBlock: number,
  { maxTry = 10, delay = 3000 } = {}
) {
  try {
    await retryAsync(
      async () => {
        try {
          const blockQuery = await sdk.GetCommongoodBlock();
          return blockQuery._commongoodMeta?.block?.number;
        } catch (err) {
          console.error(err);
          return null;
        }
      },
      {
        delay,
        maxTry,
        until: (blockNumber) => {
          return blockNumber != null && blockNumber >= expectedBlock;
        },
      }
    );
  } catch (err) {
    if (isTooManyTries(err)) {
      console.warn(`Timeout waiting for block ${expectedBlock}`);
    } else {
      throw err;
    }
  }
}

if (typeof window !== 'undefined') {
  (window as any).waitForBlock = waitForBlock;
}
