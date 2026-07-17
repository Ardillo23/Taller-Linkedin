import Container from "../../components/Container/Container";
import Button from "../../components/Button/Button";
import HeroCarousel from "../../components/HeroCarousel/HeroCarousel";

const Hero = () => {
  return (
    <section
      id="inicio"
      className="min-h-screen pt-20 bg-linear-to-br from-blue-50 via-white to-purple-50"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center min-h-screen gap-12 lg:gap-16">
          {/* Texto */}

          <div className="text-center lg:text-left">
            <span
              className="
              mt-6
              inline-block
             bg-blue-100
             text-[#1a237e]
              px-4
              py-2
              rounded-full
              font-bold
              text-lg
              sm:text-xl
              lg:text-2xl
"
            >
              Taller Online
            </span>

            <h1
              className="mt-6 text-4xl
              sm:text-5xl
              lg:text-6xl font-bold leading-tight text-[#1a237e]"
            >
              Potencia tu perfil
              <br />
              en LinkedIn
            </h1>

            <p
              className="mt-6 text-gray-600 text-base
              sm:text-lg
              lg:text-xl font-bold"
            >
              Dirigido a personas en situacion de discapacidad y
              Neurodivergencias
            </p>

            <p
              className="mt-6 text-gray-600 text-base
              sm:text-lg
              lg:text-xl"
            >
              Aprende a potenciar un perfil profesional, ampliar tu red de
              contactos y descubrir nuevas oportunidades laborales.
            </p>

            <div className="mt-10 flex flex-wrap justify-center lg:justify-start gap-4">
              <div className="bg-white rounded-xl shadow p-4">
                📅
                <br />
                <strong>8 Agosto</strong>
              </div>

              <div className="bg-white rounded-xl shadow p-4">
                🕚
                <br />
                <strong>11:00 hrs</strong>
              </div>

              <div className="bg-white rounded-xl shadow p-4">
                💻
                <br />
                <strong>100% Online</strong>
              </div>

              <div className="bg-white rounded-xl shadow p-4">
                🤟
                <br />
                <strong>LSCh</strong>
              </div>
            </div>
            {/* 
            <button className="mt-10 bg-blue-700 hover:bg-blue-800 text-white px-8 py-4 rounded-xl text-lg font-semibold transition">

              Inscribirme

            </button> */}

            {/* Boton Componente */}
            <div className="mt-10 flex justify-center lg:justify-start">
              <Button>Inscribirme</Button>
            </div>
          </div>

          {/* Imagen */}
          <div className="flex justify-center mt-12 lg:mt-0">
            <HeroCarousel />
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Hero;
