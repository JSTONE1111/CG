import React from 'react';
import { Container } from '@mui/material';
import { Row } from 'react-bootstrap';
import { useParams } from 'react-router-dom';
import { Link as RouterLink } from 'react-router-dom';
import { useCommonGood } from '../context/CommonGoodsStore';
import { observer } from 'mobx-react-lite';
import ConnectAccountButton from '../components/ConnectAccountButton';
import { CommonGoodDetailsView } from '../components/CommonGoodDetailsView';

const Back = () => <RouterLink to="/commons">Back</RouterLink>;

export const CommonGoodScreen: React.VFC = observer(() => {
  const params = useParams();
  const { id } = params;
  const commonGood = useCommonGood(id);
  if (!commonGood) {
    return (
      <Container>
        <Back />
        <p>{`Unknown Common: ${id}`}</p>
      </Container>
    );
  } else {
    return (
      <Container>
        <Row className="mt-2 mb-4">
          <ConnectAccountButton />
        </Row>
        <Back />
        <CommonGoodDetailsView commonGood={commonGood} />
      </Container>
    );
  }
});
