import { observable } from 'mobx';
import { makeAutoObservable } from 'mobx';
import { now as mobxNow } from 'mobx-utils';
import {
  MILESTONE_STATUS_ACTIVE,
  MILESTONE_STATUS_FAILED,
  MILESTONE_STATUS_SUCCEEDED,
  MILESTONE_STATUS_UPCOMING,
  COMMONGOOD_STATUS_ACTIVE,
  COMMONGOOD_STATS_FAILED,
  COMMONGOOD_STATS_SUCCEEDED,
} from '@commongood/shared/subgraph-utils';
import {
  CommonGoodRecordFragment,
  MilestoneStatus,
} from '@commongood/shared/subgraph-client';

const getKeys = <O extends object>(obj: O) =>
  Object.keys(obj) as unknown as (keyof O)[];

export type CommonGoodsStoreModel = ReturnType<
  typeof createCommonGoodsStoreModel
>;

export const createMilestone = (
  milestoneIndex: number,
  record: CommonGoodRecordFragment
) => {
  const milestone = record.milestones[milestoneIndex];
  const dueDate = new Date(milestone.startDate.getTime() + milestone.duration);
  return makeAutoObservable({
    ...milestone,
    dueDate,
    get status(): MilestoneStatus {
      switch (milestone.status) {
        case MILESTONE_STATUS_ACTIVE:
        case MILESTONE_STATUS_UPCOMING: {
          if (mobxNow(1000) >= dueDate.getTime()) {
            return milestone.minRaisedAmount.gte(record.raisedAmount)
              ? MILESTONE_STATUS_FAILED
              : MILESTONE_STATUS_SUCCEEDED;
          }
          break;
        }
      }
      return milestone.status;
    },
    get isUpcoming() {
      if (this.status === MILESTONE_STATUS_UPCOMING) {
        return true;
      }
      return false;
    },
    get isPassed() {
      switch (this.status) {
        case MILESTONE_STATUS_ACTIVE:
        case MILESTONE_STATUS_UPCOMING: {
          return false;
        }
      }
      return true;
    },

    get isActive() {
      if (this.status === MILESTONE_STATUS_ACTIVE) {
        return true;
      }
      return false;
    },
    get succeeded() {
      if (this.status === MILESTONE_STATUS_SUCCEEDED) {
        return true;
      }
      return false;
    },
    get failed() {
      if (this.status === MILESTONE_STATUS_FAILED) {
        return true;
      }
      return false;
    },
    get isLast() {
      return milestone.index === record.milestones.length - 1;
    },
  });
};

export type ObservableMilestone = ReturnType<typeof createMilestone>;

export const createCommonGoodsStoreModel = (
  record: CommonGoodRecordFragment
) => {
  const observableRecord = makeAutoObservable({
    ...record,
  });

  const milestones = observable.array(
    record.milestones
      .slice()
      .sort((a, b) => a.startDate.getTime() - b.startDate.getTime())
      .map((item) => createMilestone(item.index, record))
  );

  const updateWith = (payload: Partial<Readonly<typeof observableRecord>>) => {
    const _update = <K extends keyof CommonGoodRecordFragment>(
      key: K,
      value: CommonGoodRecordFragment[K]
    ) => {
      observableRecord[key] = value;
    };
    getKeys(payload).forEach((key) => {
      const value = payload[key];
      if (value) {
        _update(key, value);
      }
    });
  };

  return makeAutoObservable({
    ...observableRecord,
    milestones,
    get passedLastMilestoneEndDate() {
      return mobxNow(1000) >= observableRecord.lastMilestoneEndDate.getTime();
    },
    get currentMilestone() {
      const n = mobxNow(1000);
      if (!this.passedLastMilestoneEndDate) {
        return milestones.find(
          (milestone) =>
            n > milestone.startDate.getTime() && n < milestone.dueDate.getTime()
        );
      }
      return;
    },

    get state() {
      if (
        observableRecord.state === COMMONGOOD_STATUS_ACTIVE &&
        this.passedLastMilestoneEndDate
      ) {
        if (this.currentMilestone?.succeeded) {
          return COMMONGOOD_STATS_SUCCEEDED;
        }
        return COMMONGOOD_STATS_FAILED;
      }
      return observableRecord.state;
    },

    get isFundRaising() {
      if (this.currentMilestone?.isActive) {
        return true;
      }
      return false;
    },
    get failed() {
      if (this.currentMilestone?.failed) {
        return true;
      }
      return false;
    },
    get succeeded() {
      if (this.currentMilestone?.succeeded && this.currentMilestone.isLast) {
        return true;
      }
      return false;
    },

    get mainPhotoUrl(): string | undefined {
      if (this.photos.has('main')) {
        const mainPhoto = this.photos.get('main')!;
        return `https://gateway.pinata.cloud/ipfs/${mainPhoto.ipfsHash}`;
      }
      return;
    },
    get canWithdraw() {
      if (this.currentMilestone?.failed) {
        return true;
      }
      return false;
    },
    updateWith,
  });
};
