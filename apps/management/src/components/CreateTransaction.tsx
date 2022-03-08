import React, { useState, useMemo } from 'react';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import { AccountConnection, SafeTransactionStore } from '../context';

export const CreateTransaction: React.FC<{
  owners: string[];
  accountConnection: AccountConnection;
  createTransaction(
    to: string,
    value: string,
    data: string
  ): SafeTransactionStore | undefined;
}> = ({ owners, accountConnection, createTransaction }) => {
  const [transaction, setTransaction] = useState<SafeTransactionStore>();
  const [formValueTo, setFormValueTo] = useState('');
  const [formValueValue, setFormValueValue] = useState('');
  const [formValueData, setFormValueData] = useState('');

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    const to: string = e.target.elements[1].value;
    const value: string = e.target.elements[2].value;
    const data: string = e.target.elements[3].value;
    setTransaction(createTransaction(to, value, data));
    setFormValueTo('');
    setFormValueValue('');
    setFormValueData('');
  };

  const handleChangeTo = (e: any) => {
    setFormValueTo(e.target.value);
  };

  const handleChangeValue = (e: any) => {
    setFormValueValue(e.target.value);
  };

  const handleChangeData = (e: any) => {
    setFormValueData(e.target.value);
  };

  const disabled = useMemo(() => {
    const ownersLowerCase = owners.map((val) => val.toLowerCase());
    return !ownersLowerCase.includes(accountConnection.account.toLowerCase());
  }, [accountConnection.account, owners]);

  console.log(`${(transaction?.creating && 'loading') || ''}`);
  return (
    <div>
      <Form
        onSubmit={(e) => {
          handleSubmit(e);
        }}
      >
        <fieldset disabled={disabled}>
          <div style={{ fontWeight: 'bold' }}>Create Transaction</div>
          <Form.Group className="mb-3">
            <Form.Label>to:</Form.Label>
            <Form.Control
              type="text"
              onChange={(e) => {
                handleChangeTo(e);
              }}
              value={formValueTo}
            ></Form.Control>
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>value:</Form.Label>
            <Form.Control
              type="text"
              onChange={(e) => {
                handleChangeValue(e);
              }}
              value={formValueValue}
            ></Form.Control>
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>data:</Form.Label>
            <Form.Control
              type="text"
              onChange={(e) => {
                handleChangeData(e);
              }}
              value={formValueData}
            ></Form.Control>
          </Form.Group>
          <Button variant="primary" type="submit">
            Create
          </Button>
        </fieldset>
      </Form>
    </div>
  );
};
