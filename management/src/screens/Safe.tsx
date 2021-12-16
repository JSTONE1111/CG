import { Link } from "react-router-dom";
import {useWeb3Context} from '../context/Web3Context';
import { useSafeContext } from '../context/SafeContext';
import ConnectButton from '../components/ConnectButton';
import { InitSafe } from '../components/InitSafe';
import { ContractDetails } from '../components/SafeDetails';
import { Transactions } from '../components/Transactions';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';

function Safe() {
  const web3Context = useWeb3Context();
  const signer = web3Context.state.signer;

  let safeContext = useSafeContext();

  return (
    <div>
      <Container>
        <Row className="mt-2 mb-4">
          <ConnectButton/>
        </Row>
        <Row className="mb-4">
          {signer ? <InitSafe/> : null}
        </Row>
        <Row className="mb-4">
          {safeContext.state.safe ? <ContractDetails/> : null}
        </Row>
        <Row>
          {safeContext.state.safe ? <Transactions/> : null}
        </Row>
      </Container>
      <Link to="/">Back</Link>
    </div>
  );
}

export default Safe;
