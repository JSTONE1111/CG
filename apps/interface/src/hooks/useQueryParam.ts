import { useRouter } from 'next/router';

export function useQueryParam(param: string) {
  const router = useRouter();
  const value = router.query[param];
  if (Array.isArray(value)) {
    return value[0];
  }
  return value;
}
