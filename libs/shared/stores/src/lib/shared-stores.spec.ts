import { sharedStores } from './shared-stores';

describe('sharedStores', () => {
  it('should work', () => {
    expect(sharedStores()).toEqual('shared-stores');
  });
});
