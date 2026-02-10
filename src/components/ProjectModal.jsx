import { motion } from "framer-motion";
import { Github } from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const ProjectModal = ({ project, onClose }) => {
  if (!project) return null;

  const details = project.details || {};
  const pipeline = details.pipeline || [];
  const insights = details.insights || [];
  const metrics = project.metrics || [];
  const features = project.features || [];
  const rocData = project.rocData || [];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4">
      
      {/* Modal Box */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.25 }}
        className="bg-[#0f1428] rounded-2xl max-w-3xl w-full p-8 relative shadow-2xl border border-white/10 max-h-[90vh] overflow-y-auto"
      >
        
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white text-lg"
        >
          ✕
        </button>

        {/* Title */}
        <h3 className="text-3xl font-bold mb-2">
          {project.title}
        </h3>

        <p className="text-gray-400 mb-6">
          {project.description}
        </p>

        {/* Meta */}
        <div className="flex gap-6 mb-8 text-sm">
          {project.model && (
            <span className="bg-white/10 px-3 py-1 rounded-lg">
              Modelo: {project.model}
            </span>
          )}

          {project.metric && (
            <span className="bg-white/10 px-3 py-1 rounded-lg">
              {project.metric}: {project.metricValue}
            </span>
          )}
        </div>

        {/* DETAILS */}
        <div className="space-y-6 text-sm">
          
          {/* Problema */}
          {details.problem && (
            <div>
              <span className="text-primary font-mono">
                Problema de negocio
              </span>
              <p className="text-gray-300 mt-1">
                {details.problem}
              </p>
            </div>
          )}

          {/* Dataset */}
          {details.dataset && (
            <div>
              <span className="text-primary font-mono">
                Dataset
              </span>
              <p className="text-gray-300 mt-1">
                {details.dataset}
              </p>
            </div>
          )}

          {/* Pipeline */}
          {pipeline.length > 0 && (
            <div>
              <span className="text-primary font-mono">
                Pipeline
              </span>
              <ul className="list-disc list-inside text-gray-300 mt-2 space-y-1">
                {pipeline.map((step, i) => (
                  <li key={i}>{step}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Insights */}
          {insights.length > 0 && (
            <div>
              <span className="text-primary font-mono">
                Insights clave
              </span>
              <ul className="list-disc list-inside text-gray-300 mt-2 space-y-1">
                {insights.map((insight, i) => (
                  <li key={i}>{insight}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Metrics */}
          {metrics.length > 0 && (
            <div>
              <span className="text-primary font-mono">
                Métricas del modelo
              </span>

              <div className="space-y-3 mt-3">
                {metrics.map((m, i) => (
                  <div key={i}>
                    <div className="flex justify-between text-sm">
                      <span>{m.name}</span>
                      <span>
                        {(m.value * 100).toFixed(0)}%
                      </span>
                    </div>

                    <div className="w-full bg-white/10 h-2 rounded">
                      <div
                        className="bg-primary h-2 rounded"
                        style={{
                          width: `${m.value * 100}%`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Feature Importance */}
          {features.length > 0 && (
            <div>
              <span className="text-primary font-mono">
                Feature Importance
              </span>

              <div className="space-y-3 mt-3">
                {features.map((f, i) => (
                  <div key={i}>
                    <div className="flex justify-between text-sm">
                      <span>{f.name}</span>
                      <span>{f.value}%</span>
                    </div>

                    <div className="w-full bg-white/10 h-2 rounded">
                      <div
                        className="bg-cyan-400 h-2 rounded"
                        style={{
                          width: `${f.value}%`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* ROC Curve */}
        {rocData.length > 0 && (
          <div className="mt-8">
            <span className="text-primary font-mono">
              ROC Curve
            </span>

            <div className="w-full h-64 mt-4 bg-white/5 rounded-xl p-4">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={rocData}>
                  
                  <CartesianGrid strokeDasharray="3 3" />

                  <XAxis dataKey="fpr" />
                  <YAxis />

                  <Tooltip />

                  <Line
                    type="monotone"
                    dataKey="tpr"
                    stroke="#22d3ee"
                    strokeWidth={3}
                    dot={false}
                  />

                  <Line
                    type="monotone"
                    dataKey="fpr"
                    stroke="#888"
                    strokeDasharray="5 5"
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* GitHub */}
        {project.github && (
          <div className="mt-10">
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 px-5 py-2 rounded-xl transition"
            >
              <Github size={18} />
              Ver repositorio
            </a>
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default ProjectModal;
