import React from 'react';
import { Typography, Link } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { useQuery } from 'react-query';
import { getCommonGood } from '../api/CommonGood';
import { CommonGoodProcess } from '@commongood/shared/data-access-subgraph';

type AtLeast<T, K extends keyof T> = Partial<T> & Pick<T, K>;

const useCommonFromApi = (commonId: string) => {
  const query = useQuery(`cg-${commonId}`, () => getCommonGood(commonId), {
    retry: false,
    refetchOnWindowFocus: false,
  });
  const more = React.useMemo(() => {
    const text =
      query.status === 'loading'
        ? 'Loading...'
        : !query.data
        ? `Failed ${query.status === 'error' ? query.error : 'unknown'}`
        : query.data.status;
    const exists = query.data && query.data.status;
    return {
      exists,
      text,
    };
  }, [query.data, query.error, query.status]);
  return {
    ...query,
    ...more,
  };
};

export const SubgraphCommonGoodItem: React.VFC<{
  cg: AtLeast<CommonGoodProcess, 'id'>;
}> = ({ cg }) => {
  const { exists, text } = useCommonFromApi(cg.id);
  return (
    <article key={cg.id}>
      {(exists && (
        <Link component={RouterLink} to={`/commons/${cg.id}`}>
          <Typography variant="body1">{`${cg.id.substring(
            0,
            4
          )}: ${text}`}</Typography>
        </Link>
      )) || (
        <Typography variant="body1">{`${cg.id.substring(
          0,
          4
        )}: ${text}`}</Typography>
      )}
    </article>
  );
};
