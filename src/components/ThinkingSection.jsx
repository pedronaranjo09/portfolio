import { motion } from "framer-motion";
import {
  Brain,
  Cog,
  BarChart3,
  Rocket,
  Layers,
  Workflow,
} from "lucide-react";

const thinkingPoints = [
  {
    icon: Brain,
    title: "System Thinking",
    description:
      "Diseño soluciones entendiendo el sistema completo: usuarios, datos, procesos y escalabilidad futura.",
  },
  {
    icon: Cog,
    title: "Automation First",
    description:
      "Si una tarea se repite más de dos veces, la automatizo. Busco eficiencia operativa antes que esfuerzo manual.",
  },
  {
    icon: BarChart3,
    title: "Data > Opinión",
    description:
      "Las decisiones se toman con métricas. Instrumento productos para medir impacto real.",
  },
  {
    icon: Rocket,
    title: "Build → Measure → Iterate",
    description:
      "Lanzo rápido, valido con usuarios y optimizo. Mentalidad de producto, no solo de código.",
  },
  {
    icon: Layers,
    title: "Arquitectura Modular",
    description:
      "Componentes reutilizables, escalables y mantenibles. Pienso en el futuro del código desde el día 1.",
  },
  {
    icon: Workflow,
    title: "UX + Ingeniería",
    description:
      "La experiencia de usuario es parte de la ingeniería. Performance, claridad y diseño trabajan juntos.",
  },
];

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const ThinkingSection = () => {
  return (
    <section
      id="thinking"
      className="py-28 px-6 bg-gradient-to-b from-[#0b1022] to-[#070b18]"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Cómo pienso
          </h2>

          <p className="text-gray-400 max-w-2xl mx-auto">
            Más allá del código, este es mi framework mental para diseñar
            productos, automatizar procesos y construir soluciones escalables.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {thinkingPoints.map((point, i) => {
            const Icon = point.icon;

            return (
              <motion.div
                key={i}
                variants={item}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition group"
              >
                {/* Icon */}
                <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-primary/20 mb-4 group-hover:scale-110 transition">
                  <Icon className="text-primary" size={22} />
                </div>

                {/* Title */}
                <h3 className="text-xl font-semibold mb-2">
                  {point.title}
                </h3>

                {/* Description */}
                <p className="text-gray-400 text-sm leading-relaxed">
                  {point.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default ThinkingSection;
