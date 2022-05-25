import { decode, encode } from 'bs58';

function toHexString(byteArray: Uint8Array): string {
  let s = '0x';
  byteArray.forEach(function (byte) {
    s += ('0' + (byte & 0xff).toString(16)).slice(-2);
  });
  return s;
}

const fromHexString = (hexString: string) =>
  new Uint8Array(
    (hexString.match(/.{1,2}/g) || []).map((byte) => parseInt(byte, 16))
  );

export function getBytes32FromIpfsHash(ipfsListing: string) {
  return toHexString(decode(ipfsListing).slice(2));
}

export function getIpfsHashFromBytes32(bytes32Hex: string) {
  const hashHex = '1220' + bytes32Hex.slice(2);
  const hashBytes = fromHexString(hashHex);
  const hashStr = encode(hashBytes);
  return hashStr;
}
