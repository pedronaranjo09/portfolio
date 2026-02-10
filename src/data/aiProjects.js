// src/data/aiProjects.js

const aiProjects = [
  {
    id: 1,
    title: "AI Document Analyzer",
    description:
      "Sistema de análisis automático de documentos usando NLP para extraer entidades, fechas y datos clave.",
    image: "/images/ai/doc-analyzer.png",
    stack: ["Python", "OpenAI API", "NLP", "React", "FastAPI"],
    github: "https://github.com/tuuser/doc-analyzer",
    demo: "https://doc-analyzer-demo.com",
    details:
      "Permite subir PDFs y realiza extracción semántica automática, clasificación y generación de resúmenes."
  },
  {
    id: 2,
    title: "Computer Vision Quality Control",
    description:
      "Modelo de visión computacional para detección de defectos en piezas industriales.",
    image: "/images/ai/vision-qc.png",
    stack: ["Python", "TensorFlow", "OpenCV", "CNN"],
    github: "https://github.com/tuuser/vision-qc",
    demo: null,
    details:
      "Entrenado con dataset personalizado para identificar grietas, deformaciones y fallas de fabricación."
  },
  {
    id: 3,
    title: "Chatbot Embeddings Search",
    description:
      "Chatbot con búsqueda semántica usando embeddings y base vectorial.",
    image: "/images/ai/embeddings-bot.png",
    stack: ["Node.js", "LangChain", "OpenAI", "Vector DB"],
    github: "https://github.com/tuuser/embeddings-bot",
    demo: "https://embeddings-bot-demo.com",
    details:
      "Permite consultar documentación técnica con respuestas contextuales en lenguaje natural."
  }
];

export default aiProjects;
