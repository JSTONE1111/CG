import { CurrencyName } from '@commongood/shared/schema';
import { QueryTask } from '../QueryTask';

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const getConversionRate = async (_: { from: CurrencyName; to: CurrencyName }) =>
  Promise.resolve(1200);

export class GetConversionRateTask extends QueryTask<
  Awaited<ReturnType<typeof getConversionRate>>,
  Parameters<typeof getConversionRate>[0]
> {
  queryFn = getConversionRate;
  constructor(variables: Parameters<typeof getConversionRate>[0]) {
    super();
    this.variables = variables;
  }
}
