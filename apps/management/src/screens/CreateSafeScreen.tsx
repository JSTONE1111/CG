import { Link } from 'react-router-dom';
import { useWeb3Context } from '../context/Web3Context';
import { useSafeContext } from '../context/SafeContext';
import ConnectAccountButton from '../components/ConnectAccountButton';
import { InitSafe } from '../components/InitSafe';
import { ContractDetails } from '../components/SafeDetails';
import { Transactions } from '../components/Transactions';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';

export function CreateSafeScreen() {
  const web3Context = useWeb3Context();
  const signer = web3Context.state.signer;

  const safeContext = useSafeContext();

  return (
    <div>
      <Container title={'Safe'}>
        <Row className="mt-2 mb-4">
          <ConnectAccountButton />
        </Row>
        <Link to="/">Back</Link>
        <Row className="mb-4">{signer ? <InitSafe /> : null}</Row>
        <Row className="mb-4">
          {safeContext.state.safe ? <ContractDetails /> : null}
        </Row>
        <Row>{safeContext.state.safe ? <Transactions /> : null}</Row>
      </Container>
    </div>
  );
}
