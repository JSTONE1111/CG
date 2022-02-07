export const formatAddress = (address: string) => {
  if (address)
    return (
      address.substr(0, 6) +
      '...' +
      address.substr(address.length - 4, address.length)
    );
  return '';
};
