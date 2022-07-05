import moment from 'moment';
import { observer } from 'mobx-react-lite';
import { CommonGoodUpdate } from '@commongood/shared/schema';
import {
  formatAddressShort,
  getAmountFormatter,
} from '@commongood/shared/utils';
import { useRootStore } from '@commongood/interface/components';
import { UpdateBox } from './style';
import { useCommonGoodStore } from '@commongood/interface/components';

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const ProjectUpdateIcon = () => (
  <svg
    width="32"
    height="32"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx="16" cy="16" r="16" fill="#00BACF" fillOpacity="0.08" />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M16 8C14.4178 8 12.871 8.46919 11.5554 9.34824C10.2398 10.2273 9.21447 11.4767 8.60897 12.9385C8.00347 14.4003 7.84504 16.0089 8.15372 17.5607C8.4624 19.1126 9.22433 20.538 10.3431 21.6569C11.462 22.7757 12.8874 23.5376 14.4393 23.8463C15.9911 24.155 17.5997 23.9965 19.0615 23.391C20.5233 22.7855 21.7727 21.7602 22.6518 20.4446C23.5308 19.129 24 17.5823 24 16C24 13.8783 23.1571 11.8434 21.6569 10.3431C20.1566 8.84286 18.1217 8 16 8ZM16 22.6667C14.6815 22.6667 13.3925 22.2757 12.2962 21.5431C11.1999 20.8106 10.3454 19.7694 9.84081 18.5512C9.33622 17.333 9.2042 15.9926 9.46144 14.6994C9.71867 13.4062 10.3536 12.2183 11.286 11.286C12.2183 10.3536 13.4062 9.71867 14.6994 9.46143C15.9926 9.2042 17.3331 9.33622 18.5512 9.8408C19.7694 10.3454 20.8106 11.1999 21.5431 12.2962C22.2757 13.3925 22.6667 14.6815 22.6667 16C22.6667 16.8755 22.4942 17.7424 22.1592 18.5512C21.8242 19.3601 21.3331 20.095 20.714 20.714C20.095 21.3331 19.3601 21.8242 18.5512 22.1592C17.7424 22.4942 16.8755 22.6667 16 22.6667ZM16 17.3798C15.7702 17.3798 15.5497 17.2885 15.3872 17.126C15.2247 16.9634 15.1334 16.743 15.1334 16.5132V12.5132C15.1334 12.2833 15.2247 12.0629 15.3872 11.9003C15.5497 11.7378 15.7702 11.6465 16 11.6465C16.2299 11.6465 16.4503 11.7378 16.6129 11.9003C16.7754 12.0629 16.8667 12.2833 16.8667 12.5132V16.5132C16.8667 16.743 16.7754 16.9634 16.6129 17.126C16.4503 17.2885 16.2299 17.3798 16 17.3798ZM16.9668 19.3467C16.9668 19.899 16.5191 20.3467 15.9668 20.3467C15.4145 20.3467 14.9668 19.899 14.9668 19.3467C14.9668 18.7944 15.4145 18.3467 15.9668 18.3467C16.5191 18.3467 16.9668 18.7944 16.9668 19.3467Z"
      fill="#00BACF"
    />
  </svg>
);

export const UpdateCell: React.FC<{ update: CommonGoodUpdate }> = observer(
  ({ update }) => {
    const { commonGood } = useCommonGoodStore();
    const { accountStore } = useRootStore();
    function getText(update: CommonGoodUpdate) {
      const isYou =
        accountStore.connection?.account &&
        update.by.id === accountStore.connection?.account?.toLowerCase();
      switch (update.type) {
        case 'CREATED': {
          return `Project created by ${
            isYou ? 'You' : formatAddressShort(update.by.id)
          } at ${moment(update.timestamp).fromNow()}`;
        }
        case 'PLEDGE': {
          const formatAmount = getAmountFormatter(commonGood.pledgeToken, true);

          return `${
            isYou ? 'You' : formatAddressShort(update.by.id)
          } Pledged ${formatAmount(update.pledge.amount)} ${moment(
            update.timestamp
          ).fromNow()}`;
        }
        case 'PLEDGE_WITHDRAWN': {
          return `${
            isYou ? 'You' : formatAddressShort(update.by.id)
          } Withdrew ${isYou ? 'your' : 'their'} pledge at ${moment(
            update.timestamp
          ).fromNow()}`;
        }
        case 'TIMEOUT_MIN_PLEDGE': {
          return `Common failed to raise ${moment(update.timestamp).fromNow()}`;
        }
        case 'TIMEOUT_PROCESS': {
          return `Common Good Timed did not get a decision ${moment(
            update.timestamp
          ).fromNow()}`;
        }
        case 'VERDICT_FAILURE': {
          return `Common Good Failed not executor ${moment(
            update.timestamp
          ).fromNow()}`;
        }
        case 'VERDICT_SUCCESS': {
          return `Common Good Succeeded ${moment(update.timestamp).fromNow()}`;
        }
        case 'ANNOUNCEMENT': {
          return `Announcement from ${
            isYou ? 'You' : formatAddressShort(update.by.id)
          }, ${update.message}`;
        }
      }
    }
    return <UpdateBox>{getText(update)}</UpdateBox>;
  }
);
