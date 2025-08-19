import CardColores from "./Card";

const ContenedorCards = () => {
  return (
    <section className="container mt-3">
      <div className="row border border-light">
        <div className="col-12 col-md-4">
          <CardColores color="red"></CardColores>
        </div>
        <div className="col-12 col-md-4">
          <CardColores color="blue"></CardColores>
        </div>
        <div className="col-12 col-md-4">
          <CardColores color="green"></CardColores>
        </div>
      </div>
    </section>
  );
};

export default ContenedorCards;
