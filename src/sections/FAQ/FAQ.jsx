import { useState } from "react";
import SectionTitle from "../../components/SectionTitle/SectionTitle";
import Container from "../../components/Container/Container";

const questions = [
  {
    question: "¿El taller es gratuito?",
    answer: "Sí. El taller es completamente gratuito para todas las personas participantes.",
  },
  {
    question: "¿Quiénes pueden participar?",
    answer:
      "El taller está abierto a todas las personas. Sin embargo, se dará prioridad a personas en situación de discapacidad y personas neurodivergentes.",
  },
  {
    question: "¿Cómo me inscribo?",
    answer:
      "Solo debes hacer clic en el botón 'Inscribirme' disponible en esta página y completar el formulario de inscripción.",
  },
  {
    question: "¿El taller será online?",
    answer:
      "Sí. El taller se realizará completamente en modalidad online.",
  },
  {
    question: "¿Cuánto dura el taller?",
    answer:
      "La duración aproximada del taller será de 1 hora y 20 minutos.",
  },
  {
    question: "¿Habrá interpretación en LSCh?",
    answer:
      "Sí. El taller contará con interpretación en Lengua de Señas Chilena durante toda la actividad.",
  },
  {
    question: "¿Necesito tener experiencia usando LinkedIn?",
    answer:
      "No. El taller está pensado tanto para personas que recién comienzan como para quienes desean mejorar su perfil profesional.",
  },
  {
    question: "¿Qué aprenderé en el taller?",
    answer:
      "Aprenderás a crear y potenciar tu perfil de LinkedIn, ampliar tu red de contactos y utilizar la plataforma para buscar oportunidades laborales.",
  },
  {
    question: "¿El taller será grabado?",
    answer:
      "No. La actividad no será grabada.",
  },
];

const FAQ = () => {
  const [open, setOpen] = useState(null);

  const handleClick = (index) => {
    setOpen(open === index ? null : index);
  };

  return (
    <section id="preguntas" className="py-20 bg-gray-50 text-[#1a237e]">

      <Container>

        <SectionTitle
          title="Preguntas Frecuentes"
          subtitle="Resolvemos las dudas más comunes sobre el taller."
        />

        <div className="max-w-4xl mx-auto mt-12 space-y-4">

          {questions.map((item, index) => (

            <div
              key={index}
              className="bg-white rounded-2xl shadow-md border border-gray-200 overflow-hidden"
            >

              <button
                onClick={() => handleClick(index)}
                className="w-full flex justify-between items-center p-6 text-left"
              >

                <span className="font-semibold text-lg text-[#1A237E]">

                  {item.question}

                </span>

                <span className="text-2xl font-bold text-[#6344D4]">

                  {open === index ? "−" : "+"}

                </span>

              </button>

              {open === index && (

                <div className="px-6 pb-6 text-gray-600 leading-relaxed">

                  {item.answer}

                </div>

              )}

            </div>

          ))}

        </div>

      </Container>

    </section>
  );
};

export default FAQ;