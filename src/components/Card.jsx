import React from "react";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";

const CardColores = ({ color, borrarColor }) => {
  return (
    <Card className="border border-white mt-3">
      <Card.Body>
        <Card.Title>{color}</Card.Title>
        <Card.Body className="container-form d-flex justify-content-center">
          <div className="color" style={{ backgroundColor: color }}></div>
        </Card.Body>
        <Button
          variant="danger"
          className="mt-2 float-end"
          onClick={() => borrarColor(color)}
        >
          Borrar
        </Button>
      </Card.Body>
    </Card>
  );
};

export default CardColores;
