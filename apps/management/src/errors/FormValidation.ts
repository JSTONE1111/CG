function createMessage(path: string, message: string) {
  return `${message}, ${path}`;
}

export class FormValidationError extends Error {
  path: string;
  innerMessage: string;
  constructor(path: string, message: string) {
    const m = createMessage(path, message);
    super(m);
    this.path = path;
    this.innerMessage = message;
    console.log(Error);
    if (typeof Error.captureStackTrace === 'function') {
      Error.captureStackTrace(this, FormValidationError);
    } else {
      this.stack = new Error(m).stack;
    }
  }
}
