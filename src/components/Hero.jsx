import { motion } from "framer-motion";
import DataBackground from "./DataBackground";

const Hero = () => {
  return (
    <section className="relative min-h-screen bg-bg overflow-hidden flex items-center justify-center px-6 backdrop-blur-[2px]">
      
      <DataBackground />

      <div className="relative z-10 max-w-4xl text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-primary font-mono mb-4"
        >
          Data Scientist · Machine Learning · Analytics
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-5xl md:text-6xl font-bold leading-tight mb-6"
        >
          Transformo{" "}
          <span className="text-primary">datos</span>{" "}
          en{" "}
          <span className="text-accent">decisiones</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="text-gray-400 text-lg mb-10"
        >
          Desarrollo modelos, exploro patrones y construyo soluciones
          basadas en datos que generan impacto real en negocio.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <button className="px-8 py-3 rounded-xl bg-primary text-bg font-semibold hover:opacity-90 transition">
            Ver proyectos
          </button>

          <button className="px-8 py-3 rounded-xl border border-primary text-primary hover:bg-primary hover:text-bg transition">
            Cómo pienso
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
