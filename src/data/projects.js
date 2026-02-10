export const projects = [
  {
    title: "Consular Document Automation Suite",
    description:
      "Sistema en VBA para automatización de más de 15 tipos de documentos oficiales en entorno consular.",

    model: "VBA Automation",
    metric: "Time Reduction",
    metricValue: "65%",

    github: "#",

    // 👇 NUEVO
    stack: [
      "Excel VBA",
      "Word Automation",
      "Process Design",
      "Data Validation",
      "Template Mapping",
    ],

    details: {
      problem:
        "La elaboración manual de documentos consulares implicaba edición repetitiva, alto riesgo de errores tipográficos y tiempos de procesamiento prolongados.",

      dataset:
        "Hojas de Excel institucionales con registros civiles, datos personales y parámetros administrativos.",

      pipeline: [
        "Ingreso y validación de datos en Excel",
        "Normalización de formatos",
        "Mapeo dinámico a plantillas Word",
        "Generación automática de documentos",
        "Revisión y exportación final",
      ],

      insights: [
        "Automatización de más de 15 tipos documentales.",
        "Reducción significativa de errores humanos.",
        "Estandarización del formato institucional.",
      ],
    },

    metrics: [
      { name: "Time Reduction", value: 0.65 },
      { name: "Error Reduction", value: 0.55 },
      { name: "Process Efficiency", value: 0.72 },
      { name: "Document Coverage", value: 0.8 },
    ],

    features: [
      { name: "Dynamic Field Mapping", value: 90 },
      { name: "Template Automation", value: 88 },
      { name: "Input Validation", value: 76 },
      { name: "Multi-Document Engine", value: 82 },
      { name: "Scalability Design", value: 70 },
    ],

    rocData: [
      { fpr: 0, tpr: 0 },
      { fpr: 0.1, tpr: 0.45 },
      { fpr: 0.2, tpr: 0.6 },
      { fpr: 0.3, tpr: 0.72 },
      { fpr: 0.5, tpr: 0.85 },
      { fpr: 1, tpr: 1 },
    ],
  },

  {
  title: "Formula 1 Analytics Dashboard",

  description:
    "Dashboard interactivo para análisis de rendimiento en Fórmula 1, con visualización de telemetría, posiciones y estadísticas históricas.",

  model: "Data Visualization",
  metric: "Data Coverage",
  metricValue: "72 Seasons",

  github: "https://github.com/tu-repo-f1",

  stack: [
    "React",
    "Recharts",
    "REST API",
    "Data Processing",
    "UI/UX Design",
  ],

  details: {
    problem:
      "Los datos de Fórmula 1 están dispersos y poco accesibles para análisis comparativo rápido entre pilotos, escuderías y temporadas.",

    dataset:
      "Ergast Developer API con resultados históricos, posiciones, vueltas rápidas y estadísticas de carrera.",

    pipeline: [
      "Consumo de API REST",
      "Normalización de datos",
      "Procesamiento estadístico",
      "Renderizado de gráficas",
      "Interacción dinámica por usuario",
    ],

    insights: [
      "Identificación de pilotos más consistentes por temporada.",
      "Comparación de rendimiento entre escuderías.",
      "Visualización de tendencias históricas.",
    ],
  },

  metrics: [
    { name: "Seasons Covered", value: 0.72 },
    { name: "Drivers Indexed", value: 0.85 },
    { name: "Race Records", value: 0.9 },
    { name: "Query Speed", value: 0.8 },
  ],

  features: [
    { name: "Driver Comparison", value: 88 },
    { name: "Race Telemetry", value: 82 },
    { name: "Season Filtering", value: 90 },
    { name: "Team Analytics", value: 84 },
    { name: "Historical Trends", value: 86 },
  ],

  rocData: [
    { fpr: 0, tpr: 0 },
    { fpr: 0.1, tpr: 0.5 },
    { fpr: 0.2, tpr: 0.68 },
    { fpr: 0.3, tpr: 0.8 },
    { fpr: 0.5, tpr: 0.9 },
    { fpr: 1, tpr: 1 },
  ],

  chartData: [
    { name: "Race 1", sales: 12 },
    { name: "Race 2", sales: 8 },
    { name: "Race 3", sales: 15 },
    { name: "Race 4", sales: 10 },
    { name: "Race 5", sales: 18 },
  ],
}
];
