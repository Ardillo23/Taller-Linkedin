import Container from "../../components/Container/Container";
import SectionTitle from "../../components/SectionTitle/SectionTitle";
import { GraduationCap, MonitorPlay, MessageCircle } from "lucide-react";
import Instructorphoto from "../../assets/images/Juan-Carlos.jpeg";
import { useState } from "react";
import ImageModal from "../../components/Modal/ImagenModal";

const Instructor = () => {
  const [openImage, setOpenImage] = useState(false);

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
            <div
              className="relative group cursor-pointer w-56 h-56 sm:w-64 sm:h-64 md:w-72 md:h-72 lg:w-80 lg:h-80"
              onClick={() => setOpenImage(true)}
            >
              <img
                src={Instructorphoto}
                alt="Juan Carlos Lazo"
                className="w-full h-full rounded-full object-cover shadow-xl"
              />

              {/* Overlay */}
              <div
                className="
        absolute
        inset-0
        rounded-full
        bg-black/40
        opacity-0
        group-hover:opacity-100
        transition-all
        duration-300
        flex
        items-center
        justify-center
      "
              >
                <span className="text-white text-base md:text-lg font-semibold text-center px-4">
                  🔍 Ver fotografía
                </span>
              </div>
            </div>
          </div>
          {/* Información */}

          <div className="text-center lg:text-left">
            <h3 className="text-3xl md:text-4xl font-bold ">
              Juan Carlos Lazo
            </h3>

            <p className="mt-4 text-base md:text-lg text-[#6344D4] font-semibold">
              Relator del Taller de LinkedIn
            </p>

            <p
              className="
                mt-6
                text-gray-600
                leading-7
                md:leading-8
                text-base
                md:text-lg
                "
            >
              Aprenderás estrategias prácticas para crear un perfil profesional,
              fortalecer tu red de contactos y aprovechar LinkedIn como una
              herramienta para encontrar nuevas oportunidades laborales.
            </p>

            <div className="mt-8 space-y-5">
              <div className="flex items-center justify-center lg:justify-start gap-4">
                <GraduationCap className="text-[#1A23E7]" />
                <span>Taller orientado a la empleabilidad.</span>
              </div>

              <div className="flex items-center justify-center lg:justify-start gap-4">
                <MonitorPlay className="text-[#1A23E7]" />
                <span>Modalidad online y en vivo.</span>
              </div>

              <div className="flex items-center justify-center lg:justify-start gap-4">
                <MessageCircle className="text-[#1A23E7]" />
                <span>Espacio para preguntas y participación.</span>
              </div>
            </div>
          </div>
        </div>
        <ImageModal
          isOpen={openImage}
          onClose={() => setOpenImage(false)}
          image={Instructorphoto}
          alt="Juan Carlos Lazo"
        />
      </Container>
    </section>
  );
};

export default Instructor;
