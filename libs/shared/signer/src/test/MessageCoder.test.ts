import { MessageCoder } from '../lib/MessageCoder';
describe('MessageCoding', () => {
  const config = { prefix: 'set-email: ', suffix: '!' };
  const expected = 'set-email: address=0x123, email=name@example.com;!';
  const messageRaw = 'address=0x123, email=name@example.com';
  const object = { address: '0x123', email: 'name@example.com' };
  const messageCoding = new MessageCoder<typeof object>(config);

  it('appends suffixes and prefixes and endings', () => {
    expect(messageCoding.append(messageRaw)).toEqual(expected);
  });
  it('truncates suffixes and prefixes and endings', () => {
    expect(messageCoding.truncate(expected)).toEqual(messageRaw);
  });
  it('should encode and decode', () => {
    expect(messageCoding.decode(messageCoding.encode(object))).toEqual(object);
  });
});
