import Container from "../../components/Container/Container";
import SectionTitle from "../../components/SectionTitle/SectionTitle";
import {
  // UserRound,
  Users,
  BriefcaseBusiness,
  TrendingUp,
} from "lucide-react";

const Learning = () => {
  const cards = [
  // {
  //   icon: UserRound,
  //   title: "Crear un perfil",
  //   description:
  //     "Aprende a construir un perfil profesional que destaque tus habilidades.",
  // },
    {
    icon: TrendingUp,
    title: "Potenciar tu perfil",
    description:
      "Haz que tu perfil tenga mayor visibilidad y atraiga nuevas oportunidades.",
  },
  {
    icon: Users,
    title: "Crear contactos",
    description:
      "Descubre cómo ampliar tu red y conectar con profesionales y empresas.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Buscar empleo",
    description:
      "Conoce herramientas y estrategias para encontrar oportunidades laborales.",
  },
];

  return (
    <section id="contenido" className="py-20 bg-white text-[#1a237e]">
      <Container>

        <SectionTitle
          title="¿Qué aprenderás?"
          subtitle="Durante el taller descubrirás herramientas prácticas para aprovechar al máximo LinkedIn."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {cards.map((card, index) => (
            <div
              key={index}
              className="bg-white border border-gray-100 rounded-3xl p-8 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
            >
  <div className="mb-6">

  <div className="w-16 h-16 rounded-2xl bg-blue-100 flex items-center justify-center">

    <card.icon
      size={32}
      className="text-[#1A23E7]"
      strokeWidth={2.2}
    />

  </div>

</div>

              <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                {card.title}
              </h3>

              <p className="text-gray-500 leading-7">
                {card.description}
              </p>
            </div>
          ))}

        </div>

      </Container>
    </section>
  );
};

export default Learning;