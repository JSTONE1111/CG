import { EOAJudge } from '../../../types';

export class ObservableEOAJudge implements EOAJudge {
  readonly type = 'EOA';
  readonly address: string;
  isUserJudge = (address: string) => {
    return this.address === address;
  };

  constructor({ address }: EOAJudge) {
    this.address = address;
  }

  get majority() {
    return 0;
  }
}
