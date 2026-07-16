import Container from "../Container/Container";
import logo from "../../assets/images/logo-incluy.png";
import Button from "../Button/Button";

const Navbar = () => {
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <Container>
        <nav className="flex items-center justify-between h-20">

          {/* Logo */}
          <div className="flex items-center -ml-2 sm:ml-0">
            <img
              src={logo}
              alt="Fundación Incluy"
              className="h-16 sm:h-20 w-auto"
            />
          </div>

          {/* Menú escritorio */}
          <ul className="hidden lg:flex items-center gap-8 text-[#1a237e] font-medium">
            <li><a href="#inicio">Inicio</a></li>
            <li><a href="#contenido">Contenido</a></li>
            <li><a href="#Evento">Evento</a></li>
            <li><a href="#relator">Relator</a></li>
            <li><a href="#interprete">Intérprete</a></li>
            <li><a href="#inclusion">Inclusión</a></li>
            <li><a href="#preguntas">Preguntas</a></li>
            <li><a href="#contacto">Contacto</a></li>
          </ul>

          {/* Botón */}
          <Button>Inscribirme</Button>

        </nav>
      </Container>
    </header>
  );
};

export default Navbar;