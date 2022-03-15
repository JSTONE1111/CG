/**
 * @param commonGoodId The address of the common good
 * @param pledger The address of the pledger
 */
export function makePledgeId(commonGoodId: string, pledger: string): string {
  return commonGoodId.concat('-').concat(pledger);
}
