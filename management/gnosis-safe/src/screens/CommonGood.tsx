import React from 'react';
import { useParams, useLocation } from "react-router";
import {useWeb3Context} from '../context/Web3Context';
import { useSafeContext } from '../context/SafeContext';
import ConnectButton from '../components/ConnectButton';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import { CreateCG } from '../components/CreateCG';

function useQuery() {
    const { search } = useLocation();
  
    return React.useMemo(() => new URLSearchParams(search), [search]);
  }


export const CommonGood = () => {
  const web3Context = useWeb3Context();
  const signer = web3Context.state.signer;
  const account = web3Context.state.account;
  const updateAccount = web3Context.updateAccount;

  let safeContext = useSafeContext();

  

  let query = useQuery();
  const judge = query.get("judge")

  return (
    <div>
      <Container>
        <Row className="mt-2 mb-4">
          <ConnectButton/>
        </Row>
        <Row className="mb-4">
          {signer ? <CreateCG judge={judge || ''} /> : null}
        </Row>
      </Container>
    </div>
  );
};