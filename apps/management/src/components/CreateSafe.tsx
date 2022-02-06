import { useState } from 'react';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import { useWeb3Context } from '../context/Web3Context';
import { deployNewSafe } from '../api/Safe';
import { EthersAdapter } from '@gnosis.pm/safe-core-sdk';
import { useSafeContext } from '../context/SafeContext';
import { FormControlProps } from 'react-bootstrap';

export function CreateSafe() {
  const [numOwners, setNumOwners] = useState(0);
  const [formValue, setFormValue] = useState('');
  const [disabled, setDisabled] = useState(false);

  const web3Context = useWeb3Context();
  const ethersAdapter = web3Context.state.ethersAdapter as EthersAdapter;

  const safeContext = useSafeContext();
  const updateSafe = safeContext.updateSafe;

  const handleSubmit: React.FormEventHandler<HTMLFormElement> = async (e) => {
    e.preventDefault();
    setDisabled(true);

    const owners: string[] = [];
    const startIndex = 2;
    const endIndex: number = startIndex + +numOwners;

    for (let i = 2; i < endIndex; i++) {
      // @ts-ignore
      owners.push(e.target.elements[i].value);
    }
    // @ts-ignore
    const threshold = e.target.elements[endIndex].value;

    const newSafe = await deployNewSafe(ethersAdapter, owners, threshold);
    updateSafe(newSafe);
  };

  const handleChangeOwners: FormControlProps['onChange'] = (e) => {
    setFormValue(e.target.value);
    setNumOwners(parseInt(e.target.value, 10));
  };

  const tempArr: number[] = [];

  for (let i = 0; i < numOwners; i++) {
    tempArr.push(i);
  }

  const ownerInputs = tempArr.map((val) => (
    <div key={val}>
      <Form.Group className="mb-3">
        <Form.Label>Owner number {val}:</Form.Label>
        <Form.Control type="text"></Form.Control>
      </Form.Group>
    </div>
  ));

  return (
    <Form onSubmit={handleSubmit}>
      <fieldset disabled={disabled}>
        <Form.Group className="mb-3">
          <Form.Label>Number of owners:</Form.Label>
          <Form.Control
            type="number"
            onChange={handleChangeOwners}
            value={formValue}
          ></Form.Control>
        </Form.Group>
        {ownerInputs}
        <Form.Group className="mb-3">
          <Form.Label>Threshold:</Form.Label>
          <Form.Control type="number"></Form.Control>
        </Form.Group>
        <Button variant="primary" type="submit">
          Create
        </Button>
      </fieldset>
    </Form>
  );
}
