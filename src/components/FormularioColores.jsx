import React from "react";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import "../index.css";

const FormularioColores = () => {
  return (
    <section className="mt-3">
      <div className="container border rounded bg-white border border-light">
        <h3 className="text-black">Administrar Colores</h3>
        <div className="row container-form border border-light">
          <div className="col-12 col-md-6 col-lg-4 py-4 d-flex justify-content-center">
            <div className="color"></div>
          </div>
          <div className="col-12 col-md-6 col-lg-8">
            <Form>
              <Form.Group className="mb-3 mt-5">
                <Form.Control type="text" placeholder="ingrese un color" />
              </Form.Group>
              <Button
                variant="success"
                type="submit"
                className="float-end me-1 mt-2 button-form"
              >
                Guardar
              </Button>
            </Form>
          </div>
          <div className="col-12 col-md-12 col-lg-12 bg-white py-4"></div>
        </div>
      </div>
    </section>
  );
};

export default FormularioColores;
