import React from "react";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";

const CardColores = (props) => {
  return (
    <Card className="border border-white">
      <Card.Body>
        <Card.Title>Nombre Color</Card.Title>
        <Card.Body className="container-form d-flex justify-content-center">
          <div className="color"></div>
        </Card.Body>
        <Button variant="danger" className="mt-2 float-end">
          Borrar
        </Button>
      </Card.Body>
    </Card>
  );
};

export default CardColores;
