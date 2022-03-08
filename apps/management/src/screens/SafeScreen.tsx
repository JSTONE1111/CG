import { observer } from 'mobx-react-lite';
import { Link } from 'react-router-dom';
import ConnectAccountButton from '../components/ConnectAccountButton';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import { Typography } from '@mui/material';
import { useSafeStore } from '../context';
import {
  NewOrExistingSafeToggleHOC,
  SafeToggleValue,
} from '../components/NewOrExistingSafeToggleHOC';
import { SafeDetails } from '../components/SafeDetails';
import { TransactionsList } from '../components/TransactionsList';
import { CreateNewSafe } from '../components/CreateNewSafe';
import { ConnectExistingSafe } from '../components/ConnectExistingSafe';
import { ExistingSafe } from '../components/ExistingSafe';

const SafeConnection = observer(() => {
  const safeStore = useSafeStore();
  return safeStore.working ? (
    <Typography variant="h6">
      {`${safeStore.connecting ? 'connecting...' : 'creating...'}`}
    </Typography>
  ) : (
    <>
      <ExistingSafe />
      <NewOrExistingSafeToggleHOC>
        {({ toggleValue }) =>
          toggleValue === SafeToggleValue.new ? (
            <CreateNewSafe />
          ) : (
            <ConnectExistingSafe />
          )
        }
      </NewOrExistingSafeToggleHOC>
    </>
  );
});

export const SafeScreen: React.VFC = () => (
  <div>
    <Container title={'Safe'}>
      <Row className="mt-2 mb-4">
        <ConnectAccountButton />
      </Row>
      <Link to="/">Back</Link>
      <Typography variant="h2">Gnosis Safe</Typography>
      <Row className="mb-4">
        <SafeConnection />
      </Row>
      <Row className="mb-4">
        <SafeDetails />
      </Row>
      <Row>
        <TransactionsList />
      </Row>
    </Container>
  </div>
);
