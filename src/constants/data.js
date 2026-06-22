import {
  FaPython, FaReact, FaDocker, FaAws, FaGitAlt, FaDatabase,
} from 'react-icons/fa'
import {
  SiPytorch, SiTensorflow, SiOpencv, SiStreamlit, SiFastapi,
  SiPandas, SiNumpy, SiScikitlearn, SiHuggingface, SiGooglecloud,
} from 'react-icons/si'

export const profile = {
  name: 'Abrar Ul Haq Shaik',
  role: 'AI / ML Engineer',
  location: 'Hyderabad, India',
  phone: '+91 9515511279',
  email: 'shaikabrar.learn@gmail.com',
  linkedin: 'https://www.linkedin.com/in/shaik-abrar-ul-haq07/',
  github: 'https://github.com/Abrar77777',
  resume: '/resume.pdf',
  objective:
    'AI/ML Engineer with hands-on experience building LLM-powered applications, RAG systems, and computer vision pipelines using Python, PyTorch, TensorFlow, and LangChain. I turn unstructured data into production-ready AI solutions with measurable business impact.',
}

export const skills = [
  {
    title: 'AI / ML & Deep Learning',
    items: ['Machine Learning', 'Deep Learning', 'Computer Vision', 'Object Detection', 'LLMs', 'RAG', 'Agentic AI'],
  },
  {
    title: 'Generative AI & LLMs',
    items: ['Prompt Engineering', 'RAG Pipelines', 'LangChain', 'LLaMA-3', 'Groq', 'Hugging Face', 'FAISS', 'Semantic Search'],
  },
  {
    title: 'Frameworks & Libraries',
    items: ['PyTorch', 'TensorFlow', 'YOLOv8', 'OpenCV', 'EasyOCR', 'FastAPI', 'Streamlit', 'NumPy', 'Pandas', 'Scikit-learn'],
  },
  {
    title: 'Databases & Cloud',
    items: ['SQL', 'MS SQL', 'Snowflake', 'GCP', 'AWS', 'Docker', 'Kubernetes', 'REST APIs', 'Supabase'],
  },
  {
    title: 'Tools & Practices',
    items: ['ETL / ELT', 'EDA', 'Git', 'Agile / Scrum', 'Power BI'],
  },
]

export const techIcons = [
  { Icon: FaPython, name: 'Python' }, { Icon: SiPytorch, name: 'PyTorch' },
  { Icon: SiTensorflow, name: 'TensorFlow' }, { Icon: SiOpencv, name: 'OpenCV' },
  { Icon: SiFastapi, name: 'FastAPI' }, { Icon: SiStreamlit, name: 'Streamlit' },
  { Icon: SiHuggingface, name: 'HuggingFace' }, { Icon: FaReact, name: 'React' },
  { Icon: SiPandas, name: 'Pandas' }, { Icon: SiNumpy, name: 'NumPy' },
  { Icon: SiScikitlearn, name: 'Scikit-learn' }, { Icon: FaDocker, name: 'Docker' },
  { Icon: FaAws, name: 'AWS' }, { Icon: SiGooglecloud, name: 'GCP' },
  { Icon: FaDatabase, name: 'SQL' }, { Icon: FaGitAlt, name: 'Git' },
]

export const experience = [
  {
    role: 'Data Analyst Intern',
    company: 'CodTech IT Solutions',
    period: '2024 · 3 Months',
    points: [
      'Performed EDA on structured datasets (50K+ records) using Pandas and NumPy to identify trends, patterns, and anomalies, presenting findings as actionable business insights.',
      'Wrote and optimized SQL queries for data extraction and transformation across large datasets, supporting reporting with ETL best practices.',
      'Cleaned and preprocessed datasets via Python scripting, improving data accuracy by 20%+ through structured validation and automated quality checks.',
      'Collaborated with cross-functional teams in an Agile/Scrum environment to align data outputs with sprint goals.',
    ],
  },
]

export const projects = [
  {
    title: 'Universal Document Intelligence System',
    tags: ['RAG', 'LLaMA-3', 'FastAPI', 'Streamlit', 'FAISS'],
    accent: 'cyan',
    points: [
      'Production-grade multi-document RAG system supporting PDF, DOCX, CSV & TXT with real-time Q&A, source citations, and confidence scoring.',
      'Semantic search via FAISS vector store with chunking strategies and embedding optimization; integrated Groq LLaMA-3 for fast, context-grounded responses.',
      'Scalable FastAPI backend + Streamlit UI with persistent chat memory, web-search toggle, and multi-document sessions.',
    ],
    link: 'https://github.com/Abrar77777/universal-document-rag',
  },
  {
    title: 'Real-Time Pothole Detection System',
    tags: ['YOLOv8', 'TensorFlow', 'OpenCV', 'Python'],
    accent: 'violet',
    points: [
      'Trained YOLOv8 on a custom-annotated dataset with augmentation, achieving high mAP via transfer learning from COCO weights and hyperparameter tuning.',
      'Validated across diverse lighting and road conditions; designed for scalable smart-city and road-maintenance deployment.',
    ],
    link: 'https://github.com/Abrar77777/pothole-detection',
  },
  {
    title: 'Automatic Number Plate Recognition (ANPR)',
    tags: ['YOLOv8', 'EasyOCR', 'OpenCV', 'Python'],
    accent: 'cyan',
    points: [
      'End-to-end ANPR pipeline combining YOLOv8 plate localization and EasyOCR text extraction with OpenCV preprocessing (perspective correction, contrast, denoise).',
      'Optimized for motion blur, low-light, and occluded plates; architected for traffic surveillance and parking management systems.',
    ],
    link: 'https://github.com/Abrar77777/car-liecence-plate-detection',
  },
]

export const education = [
  { degree: 'Master of Computer Applications (MCA)', school: 'Adi Kavi Nannayya University, Kakinada', period: '2023 – 2025', score: '80%' },
  { degree: 'Bachelor of Computer Applications (BCA)', school: 'Acharya Nagarjuna University, Guntur', period: '2020 – 2023', score: '85%' },
]

export const certifications = [
  'Complete Data Analysis Bootcamp (Beginner–Advanced) — Udemy',
  'Robotic Process Automation (RPA) using Blue Prism — Eduskills',
  'Principles of Generative AI — Infosys',
  'MCP & AI Agents Fundamentals — Hugging Face',
  'Agile Scrum in Practice — Infosys',
]

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]
