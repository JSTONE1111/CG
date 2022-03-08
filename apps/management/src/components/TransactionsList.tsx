import React, { useEffect } from 'react';
import { CreateTransaction } from './CreateTransaction';
import { TransactionItem } from './TransactionItem';
import { SafeDetailsUpdateTask } from '../context';
import { useSafeStore } from '../context';
import { observer } from 'mobx-react-lite';

export const TransactionsList: React.VFC = observer(() => {
  const safeStore = useSafeStore();
  return (
    (safeStore.updateTask && (
      <TransactionsListInner task={safeStore.updateTask} />
    )) ||
    null
  );
});

export const TransactionsListInner: React.VFC<{
  task: SafeDetailsUpdateTask;
}> = ({ task }) => {
  const safeStore = useSafeStore();

  useEffect(() => {
    task.refresh();
  }, [task]);

  const [owners, threshold] = React.useMemo(
    () => [task.data?.owners || [], task.data?.threshold || 0],
    [task.data?.owners, task.data?.threshold]
  );

  return (
    <div>
      <h2>Transactions:</h2>
      <div className="mb-4">
        {
          <CreateTransaction
            owners={owners}
            accountConnection={task.accountConnection}
            createTransaction={safeStore.createTransaction}
          />
        }
      </div>
      <div style={{ fontWeight: 'bold' }}>Existing Transactions:</div>
      <ul>
        {safeStore.transactions.map((transactionStore, index) => (
          <li key={index}>
            <TransactionItem
              transactionContainer={transactionStore}
              owners={owners}
              threshold={threshold}
              accountConnection={task.accountConnection}
            />
          </li>
        ))}
      </ul>
    </div>
  );
};
