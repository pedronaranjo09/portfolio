import { motion } from "framer-motion";
import { Brain, Database, LineChart, Cpu } from "lucide-react";

export default function AboutMe() {
  const stats = [
    { label: "Proyectos de Data Science", value: "25+" },
    { label: "Años Programando", value: "5+" },
    { label: "Modelos Entrenados", value: "40+" },
    { label: "Dashboards Construidos", value: "30+" },
  ];

  const stack = [
    "Python",
    "Pandas",
    "NumPy",
    "Scikit‑Learn",
    "TensorFlow",
    "SQL",
    "Power BI",
    "Tableau",
    "React",
    "Next.js",
  ];

  const timeline = [
    {
      year: "2026",
      title: "Data Scientist & AI Developer",
      desc: "Desarrollo de modelos predictivos, dashboards ejecutivos y soluciones de machine learning end‑to‑end.",
    },
    {
      year: "2025",
      title: "Full Stack & Data Projects",
      desc: "Construcción de plataformas analíticas, visualización de datos y apps con React + APIs.",
    },
    {
      year: "2024",
      title: "Automatización & Software",
      desc: "Automatizaciones empresariales, macros avanzadas y pipelines de datos.",
    },
  ];

  return (
    <section className="min-h-screen bg-gradient-to-b from-black via-slate-950 to-black text-white px-6 py-20">
      <div className="max-w-6xl mx-auto">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Sobre <span className="text-cyan-400">Mí</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Científico de datos enfocado en transformar datos complejos en
            decisiones estratégicas mediante machine learning, visualización y
            desarrollo de software.
          </p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 text-center border border-white/10"
            >
              <h3 className="text-3xl font-bold text-cyan-400">
                {stat.value}
              </h3>
              <p className="text-slate-400 text-sm mt-2">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl font-semibold mb-4 text-cyan-400">
              Mi Enfoque
            </h3>
            <p className="text-slate-300 leading-relaxed mb-6">
              Combino ciencia de datos, ingeniería de software y visualización
              avanzada para construir soluciones que generan impacto real en
              negocio. Me especializo en modelos predictivos, análisis
              exploratorio y storytelling con datos.
            </p>

            {/* Icons */}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3 bg-white/5 p-4 rounded-xl border border-white/10">
                <Brain className="text-cyan-400" />
                <span>Machine Learning</span>
              </div>
              <div className="flex items-center gap-3 bg-white/5 p-4 rounded-xl border border-white/10">
                <Database className="text-cyan-400" />
                <span>Data Engineering</span>
              </div>
              <div className="flex items-center gap-3 bg-white/5 p-4 rounded-xl border border-white/10">
                <LineChart className="text-cyan-400" />
                <span>Analytics</span>
              </div>
              <div className="flex items-center gap-3 bg-white/5 p-4 rounded-xl border border-white/10">
                <Cpu className="text-cyan-400" />
                <span>AI Solutions</span>
              </div>
            </div>
          </motion.div>

          {/* Timeline */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            {timeline.map((item, i) => (
              <div
                key={i}
                className="bg-white/5 p-6 rounded-xl border border-white/10"
              >
                <span className="text-cyan-400 font-bold">{item.year}</span>
                <h4 className="font-semibold mt-1">{item.title}</h4>
                <p className="text-slate-400 text-sm mt-2">{item.desc}</p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Stack */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mt-20 text-center"
        >
          <h3 className="text-2xl font-semibold mb-6">
            Tech <span className="text-cyan-400">Stack</span>
          </h3>

          <div className="flex flex-wrap justify-center gap-3">
            {stack.map((tech, i) => (
              <span
                key={i}
                className="px-4 py-2 bg-cyan-400/10 border border-cyan-400/30 rounded-full text-sm"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
