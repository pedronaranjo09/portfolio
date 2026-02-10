import Particles from "react-tsparticles";
import { loadSlim } from "tsparticles-slim";

const DataBackground = () => {
  const particlesInit = async (engine) => {
    await loadSlim(engine);
  };

  return (
    <div className="absolute inset-0 z-0">
      <Particles
        init={particlesInit}
        style={{
          width: "100%",
          height: "100%",
        }}
        options={{
          background: {
            color: "transparent",
          },
          fpsLimit: 60,
          particles: {
            number: {
              value: 60,
              density: {
                enable: true,
                area: 900,
              },
            },
            color: {
              value: "#22d3ee",
            },
            links: {
              enable: true,
              color: "#22d3ee",
              distance: 180,
              opacity: 0.15,
              width: 1,
            },
            move: {
              enable: true,
              speed: 0.6,
            },
            opacity: {
              value: 0.35,
            },
            size: {
              value: { min: 1, max: 3 },
            },
          },
          detectRetina: true,
        }}
      />
    </div>
  );
};

export default DataBackground;
