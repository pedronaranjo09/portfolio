import { motion } from "framer-motion";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const ProjectCard = ({ project, onClick }) => {
  return (
    <motion.div
      onClick={onClick}
      whileHover={{ scale: 1.03 }}
      transition={{ duration: 0.2 }}
      className="bg-[#11162a] rounded-2xl p-6 cursor-pointer shadow-lg hover:shadow-2xl border border-white/5"
    >
      {/* TITLE */}
      <h3 className="text-xl font-semibold mb-1">
        {project.title}
      </h3>

      {/* DESCRIPTION */}
      <p className="text-gray-400 text-sm mb-4">
        {project.description}
      </p>

      {/* STACK TAGS */}
      <div className="flex flex-wrap gap-2 mb-4">
        {(project.stack || []).map((tech, i) => (
          <span
            key={i}
            className="bg-primary/20 text-primary px-2 py-1 rounded-lg text-xs font-mono"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* MODEL META */}
      <div className="flex justify-between text-sm mb-4">
        <span className="font-mono text-primary">
          Modelo: {project.model}
        </span>

        <span className="font-mono text-accent">
          {project.metric}: {project.metricValue}
        </span>
      </div>

      {/* CHART / FALLBACK */}
      <div className="h-40">
        {project.chartData &&
        project.chartData.length > 0 ? (
          <ResponsiveContainer
            width="100%"
            height="100%"
          >
            <LineChart data={project.chartData}>
              <XAxis
                dataKey="name"
                stroke="#6b7280"
              />
              <YAxis stroke="#6b7280" />
              <Tooltip />

              <Line
                type="monotone"
                dataKey={
                  project.chartData?.[0]
                    ?.churn !== undefined
                    ? "churn"
                    : "sales"
                }
                stroke="#22d3ee"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          /* FALLBACK */
          <div className="h-full flex items-center justify-center text-gray-500 text-sm border border-dashed border-white/10 rounded-xl">
            No chart available
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default ProjectCard;
