import React from "react";
import ConnectButton from "../components/ConnectButton";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import { CreateCG } from "../components/CreateCG";

export const CommonGoodScreen = () => {
  return (
    <div>
      <Container>
        <Row className="mt-2 mb-4">
          <ConnectButton />
        </Row>
        <Row className="mb-4">
          {<CreateCG />}
        </Row>
      </Container>
    </div>
  );
};
