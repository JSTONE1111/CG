import { flow, observable, makeObservable, computed } from 'mobx';

type QueryStatus = 'idle' | 'loading' | 'error' | 'success';

export abstract class QueryTask<
  TData = unknown,
  TVariables = unknown,
  TError = unknown
> {
  status: QueryStatus;
  data: TData | undefined;
  error: TError | null;
  dataUpdatedAt: number;

  private isFetching: boolean;
  protected variables?: TVariables;

  fetch = flow(function* (this: QueryTask, variables: TVariables) {
    if (this.isLoading) return;
    this.variables = variables;
    this.status = 'loading';
    yield this.refetch();
  });

  refetch = flow(function* (this: QueryTask) {
    this.isFetching = true;
    try {
      this.data = yield this.queryFn(this.variables);
      this.status = 'success';
      this.dataUpdatedAt = Date.now();
      this.onSuccess?.(this.data, this.variables);
    } catch (error) {
      this.status = 'error';
      this.error = error;
    } finally {
      this.isFetching = false;
    }
  });

  constructor() {
    makeObservable(this, {
      status: observable,
      data: observable,
      error: observable,
      dataUpdatedAt: observable,
      isError: computed,
      isIdle: computed,
      isLoading: computed,
      isLoadingError: computed,
      isRefetchError: computed,
      isSuccess: computed,
      isRefetching: computed,
    });
    this.status = 'idle';
    this.error = null;
    this.data = undefined;
    this.dataUpdatedAt = 0;
    this.isFetching = false;
  }

  onSuccess?(data: TData, variables: TVariables): Promise<void>;

  protected abstract queryFn(variables: TVariables): Promise<TData>;

  /**
   * A derived boolean from the status variable, provided for convenience.
   */
  get isError() {
    return this.status === 'error';
  }

  /**
   * A derived boolean from the status variable, provided for convenience.
   */
  get isIdle() {
    return this.status === 'idle';
  }

  /**
   * A derived boolean from the status variable, provided for convenience.
   */
  get isLoading() {
    return this.status === 'loading';
  }

  /**
   * Will be true if the query failed while fetching for the first time.
   */
  get isLoadingError() {
    return this.status === 'error' && this.dataUpdatedAt === 0;
  }

  /**
   * Will be `true` if the query failed while refetching.
   */
  get isRefetchError() {
    return this.status === 'error' && this.dataUpdatedAt > 0;
  }

  /**
   * A derived boolean from the status variable, provided for convenience.
   */
  get isRefetching() {
    return this.isFetching && this.status !== 'loading';
  }

  /**
   * A derived boolean from the status variable, provided for convenience.
   */
  get isSuccess() {
    return this.status === 'success';
  }

  reset() {
    if (this.isLoading) {
      console.log('can not reset a loading task');
    }
    this.status = 'idle';
    this.error = null;
    this.data = undefined;
    this.dataUpdatedAt = 0;
    this.isFetching = false;
  }
}
