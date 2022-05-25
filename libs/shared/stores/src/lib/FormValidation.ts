function createMessage(path: string, message: string) {
  return `${message}, ${path}`;
}

export class FormValidationError<T extends string> extends Error {
  path: T;
  innerMessage: string;
  constructor(path: T, message: string) {
    const m = createMessage(path, message);
    super(m);
    this.path = path;
    this.innerMessage = message;
    if (typeof Error.captureStackTrace === 'function') {
      Error.captureStackTrace(this, FormValidationError);
    } else {
      this.stack = new Error(m).stack;
    }
  }
}
