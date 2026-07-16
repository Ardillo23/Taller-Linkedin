import Container from "../Container/Container";
import logo from "../../assets/images/logo-incluy.png";
import Button from "../Button/Button";

const Navbar = () => {
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <Container>
        <nav className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <img src={logo} alt="Fundación Incluy" className="h-20 w-auto" />
          </div>

          {/* Menú */}
          <ul className="hidden md:flex items-center gap-8 text-[#1a237e] font-medium">
            <li>
              <a href="#inicio">Inicio</a>
            </li>

            <li>
              <a href="#contenido">Contenido</a>
            </li>

            <li>
              <a href="#Evento">Evento</a>
            </li>

            <li>
              <a href="#relator">Relator</a>
            </li>
            <li>
              <a href="#inclusion">Inclusion</a>
            </li>
            <li>
              <a href="#preguntas">Preguntas</a>
            </li>
            <li>
              <a href="#contacto">Contacto</a>
            </li>
          </ul>

          {/* Botón */}
          {/* <button className="bg-[#1a237e] hover:bg-[#141cc2] text-white px-6 py-3 rounded-xl font-semibold transition">
            Inscribirme
          </button> */}

          {/* Boton Componente */}
          <Button>Inscribirme</Button>
        </nav>
      </Container>
    </header>
  );
};

export default Navbar;
