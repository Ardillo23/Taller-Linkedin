import Container from "../../components/Container/Container";
import SectionTitle from "../../components/SectionTitle/SectionTitle";
import { Accessibility, Hand, MessageCircle } from "lucide-react";

const Interpreter = () => {
  return (
    <section id="interprete" className="py-20 bg-white text-[#1a237e]">
      <Container>

        <SectionTitle
          title="Conoce a la intérprete"
          subtitle="Una profesional que facilitará la comunicación accesible durante todo el taller."
        />

        <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-12 items-center">

          {/* Información */}

          <div className="order-2 lg:order-1 text-center lg:text-left">

            <h3 className="text-3xl md:text-4xl font-bold">
              Danny
            </h3>

            <p className="mt-4 text-base md:text-lg text-[#6344D4] font-semibold">
              Intérprete de Lengua de Señas Chilena (LSCh)
            </p>

            <p className="
mt-6
text-gray-600
leading-7
md:leading-8
text-base
md:text-lg
">
              Durante el Taller de LinkedIn, Danny será la encargada de
              interpretar los contenidos del relator a Lengua de Señas Chilena,
              permitiendo que las personas sordas puedan acceder a la información
              y participar activamente en la actividad.

              Su labor será fundamental para crear un espacio inclusivo,
              facilitando la comunicación, las preguntas y la interacción entre
              todas las personas participantes.
            </p>

            <div className="mt-8 space-y-5">

              <div className="flex items-center justify-center lg:justify-start gap-4">
                <Hand className="text-[#1A23E7]" />
                <span>
                  Interpretación en Lengua de Señas Chilena (LSCh).
                </span>
              </div>

              <div className="flex items-center justify-center lg:justify-start gap-4">
                <Accessibility className="text-[#1A23E7]" />
                <span>
                  Promueve la accesibilidad e inclusión dentro del taller.
                </span>
              </div>

              <div className="flex items-center justify-center lg:justify-start gap-4">
                <MessageCircle className="text-[#1A23E7]" />
                <span>
                  Facilita la comunicación entre participantes y relator.
                </span>
              </div>

            </div>

          </div>


          {/* Imagen */}

          <div className="order-1 lg:order-2 flex justify-center items-center">

            <div className="
w-56
h-56
sm:w-64
sm:h-64
md:w-72
md:h-72
lg:w-80
lg:h-80
rounded-full
bg-gradient-to-br
from-[#1A23E7]
to-[#6344D4]
flex
items-center
justify-center
text-white
text-2xl
font-bold
shadow-xl
">

              Foto de Danny

            </div>

          </div>


        </div>

      </Container>
    </section>
  );
};

export default Interpreter;