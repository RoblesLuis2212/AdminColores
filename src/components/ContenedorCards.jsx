import CardColores from "./Card";

const ContenedorCards = (props) => {
  return (
    <section className="container mt-4">
      <div className="row">
        {props.color.map((color, indice) => (
          <div className="col-12 col-md-4" key={indice}>
            <CardColores
              color={color}
              borrarColor={props.borrarColor}
            ></CardColores>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ContenedorCards;
