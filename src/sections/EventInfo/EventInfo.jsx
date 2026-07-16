import Container from "../../components/Container/Container";
import SectionTitle from "../../components/SectionTitle/SectionTitle";

import {
  CalendarDays,
  Clock3,
  Monitor,
  Hand,
  Timer,
} from "lucide-react";

const EventInfo = () => {
  const info = [
    {
      icon: CalendarDays,
      title: "Fecha",
      value: "Sábado 8 de Agosto",
    },
    {
      icon: Clock3,
      title: "Hora",
      value: "11:00 hrs",
    },
    {
      icon: Monitor,
      title: "Modalidad",
      value: "100% Online",
    },
    {
      icon: Hand,
      title: "Accesibilidad",
      value: "Intérprete LSCh",
    },
    {
      icon: Timer,
      title: "Duración",
      value: "1 hora 20 minutos",
    },
  ];

  return (
    <section id="Evento" className="py-20 bg-slate-50 text-[#1a237e]">
      <Container>

        <SectionTitle
          title="Información del evento"
          subtitle="Todo lo que necesitas saber antes de participar."
        />

        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 md:gap-6">

          {info.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-5 md:p-8p-8 border border-gray-100 hover:shadow-xl transition"
            >

              <div className="w-12 h-12 md:w-16 md:h-16 rounded-2xl bg-blue-100 flex items-center justify-center mb-6">

                <item.icon
                  size={26}
                  className="text-[#1A23E7]"
                />

              </div>

              <h3 className="text-sm md:text-base font-semibold text-gray-800">
                {item.title}
              </h3>

              <p className="mt-2 text-sm md:text-base text-gray-500">
                {item.value}
              </p>

            </div>
          ))}

        </div>

      </Container>
    </section>
  );
};

export default EventInfo;