import { fetch } from 'cross-undici-fetch';
import { AccountConnection } from '@commongood/shared/web3';
import { EmailNotificationRequest } from '@commongood/shared/signer';
import axios from 'axios';
import { QueryTask } from './QueryTask';
import { AccountStore } from './AccountStore';
import { makeAutoObservable } from 'mobx';

const updateEmailNotificationRequest = async ({
  email,
  connection,
}: {
  email: string;
  connection: AccountConnection;
}) => {
  return await (
    await axios.post<boolean>(
      '/api/email-notification-request',
      await EmailNotificationRequest.signRequest(email, connection)
    )
  ).data;
};

export class SubscribeQueryTask extends QueryTask<
  Awaited<ReturnType<typeof updateEmailNotificationRequest>>,
  Parameters<typeof updateEmailNotificationRequest>[0]
> {
  queryFn = updateEmailNotificationRequest;
}

interface Resolver {
  accountStore: AccountStore;
}

export class SubscribeStore {
  resolver: Resolver;
  task = new SubscribeQueryTask();

  constructor(resolver: Resolver) {
    this.resolver = resolver;
    makeAutoObservable(this);
  }
  fetch = async ({ email }: { email: string }) => {
    if (this.connection) {
      this.task.fetch({
        email,
        connection: this.connection,
      });
    }
  };
  get connection() {
    return this.resolver.accountStore.connection;
  }
}
