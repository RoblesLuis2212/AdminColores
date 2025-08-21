import React, { useEffect, useState } from "react";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import "../index.css";
import { useForm } from "react-hook-form";
import ContenedorCards from "./ContenedorCards";

const FormularioColores = () => {
  //Validacion del formulario
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const coloresLocalStorage =
    JSON.parse(localStorage.getItem("colorKey")) || [];

  const [colores, setColor] = useState(coloresLocalStorage);

  useEffect(() => {
    localStorage.setItem("colorKey", JSON.stringify(colores));
  }, [colores]);

  const colorRepetido = (nombreColor) => {
    if (colores.includes(nombreColor)) {
      alert("El color ingresado ya esta en la lista");
      return;
    }
    setColor([...colores, nombreColor]);
  };

  const postValidaciones = (data) => {
    colorRepetido(data.color.trim().toLowerCase());
    reset();
  };

  const borrarColor = (nombreColor) => {
    const buscarColor = colores.filter((itemColor) => itemColor != nombreColor);
    setColor(buscarColor);
  };

  const ultimoColor = colores.at(-1); //Obtenemos el ultimo color almacenado en el local storage

  return (
    <section className="mt-3">
      <div className="container border rounded bg-white border border-light">
        <h3 className="text-black">Administrar Colores</h3>
        <div className="row container-form border border-light">
          <div className="col-12 col-md-6 col-lg-4 py-4 d-flex justify-content-center">
            <div
              className="color"
              style={{ backgroundColor: ultimoColor }}
            ></div>
          </div>
          <div className="col-12 col-md-6 col-lg-8">
            <Form onSubmit={handleSubmit(postValidaciones)}>
              <Form.Group className="mb-3 mt-5">
                <Form.Control
                  type="text"
                  placeholder="ingrese un color"
                  {...register("color", {
                    required: "El campo color es un dato requerido",
                    minLength: {
                      value: 3,
                      message:
                        "El nombre del color debe contener minimo 3 caracteres",
                    },
                    maxLength: {
                      value: 10,
                      message:
                        "El nombre del color debe contener maximo 10 caracteres",
                    },
                  })}
                />
                <Form.Text className="text-danger">
                  {errors.color?.message}
                </Form.Text>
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
      <ContenedorCards
        color={colores}
        borrarColor={borrarColor}
      ></ContenedorCards>
    </section>
  );
};

export default FormularioColores;
