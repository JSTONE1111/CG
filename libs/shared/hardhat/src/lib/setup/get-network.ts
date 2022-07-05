import { NETWORKS } from './networks';
import { TNetworkInfo } from './network-info';
import { NetworkName } from './network-names';

export const getNetworks = (
  additionalFields: Record<string, any>
): Record<string, TNetworkInfo | any> => {
  const result: Record<NetworkName, TNetworkInfo | any> = { ...NETWORKS };
  for (const n in NETWORKS) {
    const names = n as NetworkName;
    result[names] = { ...NETWORKS[names], ...additionalFields };
  }

  return result;
};
