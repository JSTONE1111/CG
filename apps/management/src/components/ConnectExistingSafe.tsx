import { useMemo, useState } from 'react';
import Form from 'react-bootstrap/Form';
import { Col, Row, Button } from 'react-bootstrap';
import { useSafeStore } from '../context';

const validAddress = (address: string): boolean =>
  /^0x[a-fA-F0-9]{40}$/i.test(address);

export const ConnectExistingSafe: React.VFC = () => {
  const safeStore = useSafeStore();
  const [address, setAddress] = useState('');
  const isValidAddress = useMemo(
    () =>
      validAddress(address) &&
      (safeStore.safe?.getAddress()
        ? safeStore.safe?.getAddress() !== address
        : true),
    [address, safeStore.safe]
  );

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    safeStore.connectExistingSafe(e.target.elements[1].value);
  };

  return (
    <Form
      onSubmit={(e) => {
        handleSubmit(e);
      }}
    >
      <fieldset disabled={safeStore.connecting}>
        <Form.Group className="mb-3">
          <Form.Label>Contract address:</Form.Label>
          <Row>
            <Col>
              <Form.Control
                type="text"
                onChange={(e) => setAddress(e.target.value)}
                value={address}
              ></Form.Control>
            </Col>
            <Col>
              <Button
                variant="primary"
                type="submit"
                disabled={!isValidAddress || safeStore.working}
              >
                Connect
              </Button>
            </Col>
          </Row>
        </Form.Group>
      </fieldset>
    </Form>
  );
};
