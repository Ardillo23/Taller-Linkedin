import Container from "../../components/Container/Container";
import SectionTitle from "../../components/SectionTitle/SectionTitle";

import {
  Hand,
  Monitor,
  HeartHandshake,
} from "lucide-react";

const Accessibility = () => {
  const features = [
    {
      icon: Hand,
      title: "Interpretación LSCh",
      description:
        "El taller contará con interpretación en Lengua de Señas Chilena durante toda la sesión.",
    },
    {
      icon: Monitor,
      title: "100% Online",
      description:
        "Participa desde cualquier lugar con una conexión a Internet.",
    },
    {
      icon: HeartHandshake,
      title: "Enfoque Inclusivo",
      description:
        "Prioridad para personas en situación de discapacidad y neurodivergencias, abierto a toda la comunidad.",
    },
  ];

  return (
    <section id="inclusion" className="py-20 bg-slate-50 text-[#1a237e]">
      <Container>

        <SectionTitle
          title="Un taller pensado para todas las personas"
          subtitle="La inclusión es parte fundamental de esta experiencia."
        />

        <div className="grid lg:grid-cols-3 gap-8">

          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl border border-gray-100 p-8 shadow-sm hover:shadow-xl transition-all duration-300"
            >

              <div className="w-16 h-16 rounded-2xl bg-[#1A23E7]/10 flex items-center justify-center mb-6">

                <feature.icon
                  size={32}
                  className="text-[#1A23E7]"
                />

              </div>

              <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                {feature.title}
              </h3>

              <p className="text-gray-600 leading-7">
                {feature.description}
              </p>

            </div>
          ))}

        </div>

      </Container>
    </section>
  );
};

export default Accessibility;