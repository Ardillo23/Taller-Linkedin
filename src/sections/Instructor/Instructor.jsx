import Container from "../../components/Container/Container";
import SectionTitle from "../../components/SectionTitle/SectionTitle";
import { GraduationCap, MonitorPlay, MessageCircle } from "lucide-react";

const Instructor = () => {
  return (
    <section id="relator" className="py-20 bg-white text-[#1a237e]">
      <Container>

        <SectionTitle
          title="Conoce al relator"
          subtitle="El taller será impartido por un profesional que te acompañará paso a paso."
        />

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Imagen */}

          <div className="flex justify-center">

            <div className="w-80 h-80 rounded-full bg-gradient-to-br from-[#1A23E7] to-[#6344D4] flex items-center justify-center text-white text-2xl font-bold shadow-xl">

              Foto

            </div>

          </div>

          {/* Información */}

          <div>

            <h3 className="text-4xl font-bold ">

              Juan Carlos Lazo

            </h3>

            <p className="mt-4 text-lg text-[#6344D4] font-semibold">

              Relator del Taller de LinkedIn

            </p>

            <p className="mt-6 text-gray-600 leading-8">

              Aprenderás estrategias prácticas para crear un perfil profesional,
              fortalecer tu red de contactos y aprovechar LinkedIn como una herramienta
              para encontrar nuevas oportunidades laborales.

            </p>

            <div className="mt-8 space-y-5">

              <div className="flex items-center gap-4">
                <GraduationCap className="text-[#1A23E7]" />
                <span>Taller orientado a la empleabilidad.</span>
              </div>

              <div className="flex items-center gap-4">
                <MonitorPlay className="text-[#1A23E7]" />
                <span>Modalidad online y en vivo.</span>
              </div>

              <div className="flex items-center gap-4">
                <MessageCircle className="text-[#1A23E7]" />
                <span>Espacio para preguntas y participación.</span>
              </div>

            </div>

          </div>

        </div>

      </Container>
    </section>
  );
};

export default Instructor;