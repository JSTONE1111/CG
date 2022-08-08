import { flow } from 'lodash';

export interface MessageCoderConfig {
  prefix?: string;
  suffix?: string;
  separator?: string;
}

const prepend = (prefix: string) => (message: string) => prefix + message;
const append = (suffix: string) => (message: string) => message + suffix;
const truncateEnd =
  (ending: string) =>
  (message: string): string =>
    message.endsWith(ending) ? message.slice(0, -1) : message;
const truncateStart = (prefix: string) => (message: string) =>
  prefix.length !== 0 && message.startsWith(prefix)
    ? message.slice(prefix.length)
    : message;

export class MessageCoder<
  T extends Record<string, string> & { address: string }
> {
  constructor(public config: MessageCoderConfig = {}) {}
  get separator() {
    return this.config.separator || ', ';
  }
  get prefix() {
    return this.config.prefix || '';
  }
  get suffix() {
    return this.config.suffix || '';
  }
  get ending() {
    return ';';
  }
  truncate = flow(
    truncateEnd(this.suffix),
    truncateEnd(this.ending),
    truncateStart(this.prefix)
  );

  append = flow(append(this.ending), prepend(this.prefix), append(this.suffix));

  encode = (obj: T): string =>
    this.append(
      Object.entries(obj)
        .sort(([a], [b]) => ('' + a).localeCompare(b))
        .reduce(
          (acc, [key, value], index, array) =>
            acc +
            `${key}=${value}${
              index !== array.length - 1 ? this.separator : ''
            }`,
          ''
        )
    );

  decode = (message: string): T =>
    this.truncate(message)
      .split(this.separator)
      .map((line) => line.split('=') as [keyof T, T[keyof T]])
      .reduce((acc, [key, value], index, array) => {
        acc[key] = value;
        return acc;
      }, {} as T);
}
