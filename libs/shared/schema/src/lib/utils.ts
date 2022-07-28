import { z, ZodTypeAny } from 'zod';

export const addressSchema = z
  .string()
  .refine((address: string): boolean => /^0x[a-fA-F0-9]{40}$/i.test(address));

// Isomorphic file schema. File is not available in the server.
export const fileSchema = z.custom<File>(
  (value) => typeof window !== 'undefined' && value instanceof File
);

export function zodArrayIgnoreUnknown<T extends ZodTypeAny>(zodType: T) {
  const isKnownItem = (item: unknown, index: number) => {
    const parseResult = zodType.safeParse(item);
    if (parseResult.success === false) {
      console.warn(
        `Ignoring unknown item at index ${index}`,
        parseResult.error
      );
    }
    return parseResult.success;
  };

  return z.preprocess(
    (val) => toSafeArray(val).filter(isKnownItem),
    z.array(zodType)
  );
}

function toSafeArray(item: unknown): Array<unknown> {
  if (isArray(item)) {
    return item;
  }
  return [item];
}

function isArray<T>(item: unknown): item is Array<T> {
  return Array.isArray(item);
}
