// @ts-ignore
// eslint-disable-next-line @typescript-eslint/no-empty-function
const noop = <T>(..._arg: T) => {};

export const log =
  (process.env.NODE_ENV === 'development' && console.log) || noop;
