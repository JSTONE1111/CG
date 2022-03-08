import { observer } from 'mobx-react-lite';
import { Col, Row, Button, FormLabel } from 'react-bootstrap';
import { useSafeStore } from '../context';

export const ExistingSafe: React.VFC = observer(() => {
  const safeStore = useSafeStore();
  return safeStore.connected ? (
    <Row>
      <Col>
        <FormLabel>{`${
          safeStore.reconnected ? 'Reconnected' : 'Connected'
        } to safe: ${safeStore.safe?.getAddress()}`}</FormLabel>
      </Col>
      <Col>
        <Button
          variant="primary"
          type="submit"
          onClick={safeStore.disconnect}
          disabled={!safeStore.safe}
        >
          Disconnect
        </Button>
      </Col>
    </Row>
  ) : null;
});
