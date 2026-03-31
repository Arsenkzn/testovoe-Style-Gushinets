import type { BackgroundErrorShape } from './contracts';

export class ApiClientError extends Error {
  code: BackgroundErrorShape['code'];
  status?: number;

  constructor(message: string, code: BackgroundErrorShape['code'], status?: number) {
    super(message);
    this.name = 'ApiClientError';
    this.code = code;
    this.status = status;
  }
}

export function toErrorShape(error: unknown): BackgroundErrorShape {
  if (error instanceof ApiClientError) {
    return {
      code: error.code,
      message: error.message,
      status: error.status,
    };
  }

  if (error instanceof Error) {
    return {
      code: 'generic',
      message: error.message,
    };
  }

  return {
    code: 'generic',
    message: 'Something went wrong. Please try again.',
  };
}
