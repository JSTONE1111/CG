import { observer } from 'mobx-react-lite';
import React from 'react';
import { Link } from 'react-router-dom';
import { SafeDetailsUpdateTask, useSafeStore } from '../context';

const highlight = {
  backgroundColor: '#FFFF00',
};

const OwnersList: React.VFC<{
  owners: string[];
  account?: string;
}> = ({ owners, account }) => (
  <ul>
    {owners.map((val) => {
      return account &&
        account.toLocaleLowerCase() === val.toLocaleLowerCase() ? (
        <li key={val.toString()} style={highlight}>
          {val}
        </li>
      ) : (
        <li key={val.toString()}>{val}</li>
      );
    })}
  </ul>
);

export const SafeDetails: React.VFC = observer(() => {
  const safeStore = useSafeStore();
  return (
    (safeStore.updateTask && (
      <SafeDetailsInner task={safeStore.updateTask} />
    )) ||
    null
  );
});

const SafeDetailsInner: React.VFC<{
  task: SafeDetailsUpdateTask;
}> = observer(({ task }) => {
  const safeAddress = task.data?.address;
  return (
    <div>
      <h2>Safe Details:</h2>
      <div>address: {safeAddress || ''}</div>
      {safeAddress && (
        <Link to={`/create?judge=${safeAddress}`}>Create CG with Safe</Link>
      )}
      <div>
        Owners:
        {task.data && (
          <OwnersList
            account={task.accountConnection.account}
            owners={task.data.owners}
          />
        )}
        <ul>{}</ul>
      </div>
      <div>threshold: {task.data?.threshold || 0}</div>
      <div>balance: {task.data?.balanceEtherFormatted || 0}</div>
    </div>
  );
});
