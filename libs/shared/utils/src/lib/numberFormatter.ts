import { utils, BigNumberish, BigNumber } from 'ethers';
import { formatUnits, parseUnits } from '@ethersproject/units';

const decimalSeparator = '.';
const thousandsSeparator = ',';
export const WAD_DECIMALS = 18;

const separateThousands = (str?: string, separator = thousandsSeparator) => {
  if (!str?.trim().length) return;

  return str.replace(/\B(?=(\d{3})+(?!\d))/g, separator);
};

type FormatConfig = {
  empty?: string;
  thousandsSeparator?: string;
  decimalSeparator?: string;
  precision?: number;
  padEnd?: boolean;
  decimals?: number;
  suffix?: string;
  prefix?: string;
};

export const formatNumber = (
  num: BigNumberish | undefined,
  config?: FormatConfig
) => {
  const _empty = config?.empty ?? '0';

  if (num === undefined || num === '') return _empty;

  const _thousandsSeparator = config?.thousandsSeparator ?? thousandsSeparator;
  const _decimalSeparator = config?.decimalSeparator ?? decimalSeparator;

  let str = num.toString();

  // Trim leading zeros
  while (str.length && str[0] === '0') {
    str = str.substring(1);
  }

  if (!str.length) return _empty;

  function appendFixes(amount: string) {
    const _suffix = config?.suffix ? ` ${config?.suffix}` : '';
    const _prefix = config?.prefix ? `${config?.prefix}` : '';
    return _suffix + amount + _prefix;
  }
  // Return ~0 for >0 numbers trimmed to only zeros
  function formatNearZero(formatted: string) {
    if (
      num?.toString().trim() &&
      formatted
        ?.split('')
        .filter(
          (char) => char !== _decimalSeparator && char !== _thousandsSeparator
        )
        .every((char) => char === '0')
    ) {
      return '~' + appendFixes(formatted);
    }

    return appendFixes(formatted);
  }

  if (str.includes(_decimalSeparator)) {
    const [pre, post] = str.split(_decimalSeparator);

    // Formatted preDecimal
    const formattedPre = separateThousands(pre, _thousandsSeparator) || '0';

    if (post === '0') return formatNearZero(pre);

    const formattedPost = post
      .substring(0, config?.precision ?? WAD_DECIMALS)
      .padEnd(config?.padEnd ? config?.precision ?? 0 : 0, '0');

    // If we can ignore postDecimal
    if (!formattedPost || config?.precision === 0) {
      return formatNearZero(formattedPre);
    }

    // Return entire preDecimal + postDecimal
    return formatNearZero(
      [formattedPre, formattedPost].join(_decimalSeparator)
    );
  }

  const formatted = separateThousands(str, _thousandsSeparator);
  return appendFixes(formatted || '0');
};

export const parseNumber = (
  val?: string,
  {
    prefix,
    suffix,
  }: {
    suffix: string;
    prefix: string;
  } = {
    prefix: '',
    suffix: '',
  }
) => {
  const thousandsSeparator = ',';
  const decimalSeparator = '.';
  const allowedValueChars = [
    '0',
    '1',
    '2',
    '3',
    '4',
    '5',
    '6',
    '7',
    '8',
    '9',
    thousandsSeparator,
    decimalSeparator,
  ];
  return parseFloat(
    (val !== undefined ? val : '0')
      .replace(new RegExp(thousandsSeparator, 'g'), '')
      .replace(prefix, '')
      .replace(suffix, '')
      .split('')
      .filter((char) => allowedValueChars.includes(char))
      .join('') || '0'
  );
};

const rate = 1200;

export const toEth = (amount: string) =>
  utils.parseUnits(`${Math.round(parseNumber(amount) * 1e18)}`, 'wei');

export const fromUsd = (value: string) =>
  (parseNumber(value) / rate).toString();
export const toUsd = (value: string) => (parseNumber(value) * rate).toFixed(2);

/**
 * Returns a Wad representation of a given [value], parsed with 18 digits.
 *
 * A wad is a decimal number with 18 digits of precision.
 * Wad: 1e-18
 * Ref: https://github.com/dapphub/ds-math
 *
 * @example
 * // returns 1000000000000000000
 * parseWad(1);
 *
 */
export const parseWad = (value?: BigNumberish) =>
  parseUnits(value?.toString() || '0', WAD_DECIMALS);

/**
 * Returns a string representation of a given [wadValue] with [decimials] digits.
 *
 * A wad is a decimal number with 18 digits of precision.
 * Wad: 1e-18
 * Ref: https://github.com/dapphub/ds-math
 *
 * @example
 * // returns 1
 * fromWad(1000000000000000000);
 *
 */
export const fromWad = (
  wadValue?: BigNumberish,
  decimals: number = WAD_DECIMALS
) => {
  const result = formatUnits(wadValue ?? '0', decimals);
  return result.substring(result.length - 2) === '.0'
    ? result.substring(0, result.length - 2)
    : result;
};

/**
 * Returns a formatted string of given [wadValue], formatted according to the given [formatConfig].
 *
 * A wad is a decimal number with 18 digits of precision.
 * Wad: 1e-18
 * Ref: https://github.com/dapphub/ds-math
 *
 * @example
 * // returns 1,000
 * formatWad(1000000000000000000000, { thousandsSeparator: ',' });
 *
 */
export const formatWad = (
  wadValue?: BigNumberish,
  formatConfig?: FormatConfig
) => {
  if (wadValue === undefined && wadValue === null && wadValue === '') return;

  let _wadValue = wadValue;
  if (_wadValue?.toString().includes('.')) {
    _wadValue = _wadValue.toString().split('.')[0];
  }

  return formatNumber(fromWad(_wadValue, formatConfig?.decimals), formatConfig);
};

export const betweenZeroAndOne = (amount: BigNumber) => {
  return amount?.lt(parseWad('1')) && amount.gt(0);
};

export const formatEth = (
  amount: BigNumber | string,
  {
    precision = 0,
    adjustedPrecision = true,
    ...rest
  }: {
    adjustedPrecision?: boolean;
  } & FormatConfig
) => {
  // Account for being passed a string amount or a BigNumber amount
  const isBetweenZeroAndOne =
    (BigNumber.isBigNumber(amount) && betweenZeroAndOne(amount)) ||
    betweenZeroAndOne(parseWad(amount));

  const precisionAdjusted =
    adjustedPrecision && isBetweenZeroAndOne ? 4 : precision;

  const formattedETHAmount = formatWad(amount, {
    precision: precisionAdjusted,
    ...rest,
  });

  return {
    precisionAdjusted,
    formattedETHAmount,
    isBetweenZeroAndOne,
    amount,
  };
};
