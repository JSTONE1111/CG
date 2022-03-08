import { useCallback, useMemo, useState } from 'react';
import Form from 'react-bootstrap/Form';
import { Col, Row, Button } from 'react-bootstrap';
import { useSafeStore } from '../context';

const validAddress = (address: string): boolean =>
  /^0x[a-fA-F0-9]{40}$/i.test(address);

export const CreateNewSafe: React.VFC = () => {
  const safeStore = useSafeStore();
  const [input, setInput] = useState('');
  const [threshold, setThreshold] = useState(0);
  const [addresses, setAddresses] = useState<string[]>([]);
  const isValidAddress = useMemo(
    () => validAddress(input) && !addresses.includes(input),
    [input, addresses]
  );
  const canSubmit = useMemo(
    () => addresses.length > 0 && threshold > 0,
    [addresses.length, threshold]
  );
  const handleSubmit = async () => {
    safeStore.deployNewSafe(addresses, threshold);
  };

  // eslint-disable-next-line @typescript-eslint/no-empty-function
  const addAddress = () => {
    setAddresses([input, ...addresses]);
    if (threshold === 0) {
      setThreshold(1);
    }
    setInput('');
  };
  const removeAddress = useCallback(
    (address: string) => {
      setAddresses(addresses.filter((addr) => addr !== address));
    },
    [addresses]
  );
  const list = useMemo(
    () =>
      addresses.map((address) => (
        <div key={address}>
          <Form.Group className="mb-3">
            <Row>
              <Col>
                <Form.Label>{address}</Form.Label>
              </Col>
              <Col>
                <Button
                  variant="primary"
                  type="submit"
                  onClick={() => removeAddress(address)}
                >
                  Delete
                </Button>
              </Col>
            </Row>
          </Form.Group>
        </div>
      )),
    [addresses, removeAddress]
  );

  console.log({
    input,
    threshold,
    addresses,
    canSubmit,
  });

  return (
    <Form>
      <fieldset disabled={safeStore.working}>
        <Form.Group className="mb-3">
          <Form.Label>Add new Address:</Form.Label>
          <Row>
            <Col>
              <Form.Control
                type="text"
                onChange={(e) => setInput(e.target.value)}
                value={input}
              ></Form.Control>
            </Col>
            <Col>
              <Button
                variant="primary"
                type="submit"
                onClick={addAddress}
                disabled={!isValidAddress}
              >
                Add
              </Button>
            </Col>
          </Row>
        </Form.Group>
        {list}
        <Form.Group className="mb-3">
          <Form.Label>Threshold:</Form.Label>
          <Form.Control
            type="number"
            value={threshold}
            min={1}
            max={addresses.length - 1}
            onChange={(e) => setThreshold(parseInt(e.target.value))}
          ></Form.Control>
        </Form.Group>
        <Button
          variant="primary"
          type="submit"
          disabled={!canSubmit}
          onClick={() => handleSubmit()}
        >
          Create
        </Button>
      </fieldset>
    </Form>
  );
};
