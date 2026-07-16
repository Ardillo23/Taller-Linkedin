import Container from "../Container/Container";
import logo from "../../assets/images/logo-incluy-blanco.png";

const Footer = () => {
  return (
    <footer id="contacto" className="bg-[#1A237e] text-white py-16">
      <Container>
        <div className="grid md:grid-cols-2 gap-10">
          <div>
            <div className="flex items-center">
              <img src={logo} alt="Fundación Incluy" className="h-10 w-auto" />
              <h2 className="text-2xl font-bold">Incluy</h2>
            </div>

            <p className="mt-4 text-blue-100">
              Promoviendo la inclusión y generando oportunidades para todas las
              personas.
            </p>
          </div>

          <div className="md:text-right">
            <p>Taller de LinkedIn</p>

            <p className="mt-2">Sábado 8 de Agosto</p>

            <p className="mt-2">11:00 hrs</p>

            <p className="mt-2">Modalidad Online</p>
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
