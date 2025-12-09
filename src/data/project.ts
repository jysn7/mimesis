export interface Project {
  id: string;
  title: string;
  description: string;
  category: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  technologies: string[];
  features: string[];
  learningOutcomes: string[];
  timeEstimate: string;
}

export const categories = [
  'ALL',
  'NETWORKING',
  'WEBDEV',
  'MICROCONTROLLERS',
  'DATA SCIENCE',
  'MOBILE',
  'AI/ML',
  'SECURITY',
] as const;

export type Category = typeof categories[number];

export const projects: Project[] = [
  {
    id: '1',
    title: 'Network Traffic Analyzer',
    description: 'Build a real-time network traffic monitoring tool that captures, analyzes, and visualizes network packets. Learn about protocols, packet structures, and network security fundamentals.',
    category: 'NETWORKING',
    difficulty: 'Intermediate',
    technologies: ['Python', 'Scapy', 'Wireshark', 'Flask'],
    features: ['Packet capture', 'Protocol analysis', 'Traffic visualization', 'Anomaly detection'],
    learningOutcomes: ['Network protocols', 'Packet analysis', 'Data visualization', 'Security basics'],
    timeEstimate: '3-4 weeks',
  },
  {
    id: '2',
    title: 'E-Commerce Platform',
    description: 'Create a full-stack e-commerce platform with user authentication, product management, shopping cart, and payment integration.',
    category: 'WEBDEV',
    difficulty: 'Advanced',
    technologies: ['React', 'Node.js', 'PostgreSQL', 'Stripe'],
    features: ['User auth', 'Product catalog', 'Cart system', 'Payment processing'],
    learningOutcomes: ['Full-stack development', 'Database design', 'API integration', 'Security'],
    timeEstimate: '6-8 weeks',
  },
  {
    id: '3',
    title: 'Smart Home Controller',
    description: 'Design an IoT-based smart home system using microcontrollers to control lights, temperature, and security features.',
    category: 'MICROCONTROLLERS',
    difficulty: 'Intermediate',
    technologies: ['Arduino', 'ESP32', 'MQTT', 'React Native'],
    features: ['Device control', 'Sensor monitoring', 'Mobile app', 'Automation rules'],
    learningOutcomes: ['Embedded systems', 'IoT protocols', 'Hardware integration', 'Mobile dev'],
    timeEstimate: '4-5 weeks',
  },
  {
    id: '4',
    title: 'Sentiment Analysis Dashboard',
    description: 'Build a dashboard that performs sentiment analysis on social media data using NLP techniques and visualizes trends.',
    category: 'DATA SCIENCE',
    difficulty: 'Intermediate',
    technologies: ['Python', 'NLTK', 'Pandas', 'Plotly'],
    features: ['Data collection', 'NLP processing', 'Sentiment scoring', 'Interactive charts'],
    learningOutcomes: ['NLP basics', 'Data processing', 'Visualization', 'API integration'],
    timeEstimate: '3-4 weeks',
  },
  {
    id: '5',
    title: 'Portfolio Website Builder',
    description: 'Create a drag-and-drop portfolio website builder that allows users to create beautiful personal websites without coding.',
    category: 'WEBDEV',
    difficulty: 'Advanced',
    technologies: ['React', 'TypeScript', 'DnD Kit', 'Tailwind'],
    features: ['Drag-and-drop', 'Templates', 'Custom styling', 'Export to HTML'],
    learningOutcomes: ['React patterns', 'State management', 'UI/UX design', 'Code generation'],
    timeEstimate: '5-6 weeks',
  },
  {
    id: '6',
    title: 'Weather Station',
    description: 'Build a personal weather station that collects environmental data and displays it on a web dashboard.',
    category: 'MICROCONTROLLERS',
    difficulty: 'Beginner',
    technologies: ['Raspberry Pi', 'Python', 'SQLite', 'Chart.js'],
    features: ['Sensor reading', 'Data logging', 'Web dashboard', 'Alerts'],
    learningOutcomes: ['Hardware basics', 'Data collection', 'Web development', 'APIs'],
    timeEstimate: '2-3 weeks',
  },
  {
    id: '7',
    title: 'VPN Server Setup',
    description: 'Configure and deploy your own VPN server for secure remote access and learn about encryption protocols.',
    category: 'NETWORKING',
    difficulty: 'Intermediate',
    technologies: ['Linux', 'WireGuard', 'Docker', 'Nginx'],
    features: ['VPN tunneling', 'Encryption', 'Multi-device support', 'Kill switch'],
    learningOutcomes: ['Network security', 'Server administration', 'Encryption', 'Docker'],
    timeEstimate: '2-3 weeks',
  },
  {
    id: '8',
    title: 'Stock Price Predictor',
    description: 'Develop a machine learning model to predict stock prices using historical data and various technical indicators.',
    category: 'DATA SCIENCE',
    difficulty: 'Advanced',
    technologies: ['Python', 'TensorFlow', 'Pandas', 'Streamlit'],
    features: ['Data fetching', 'Feature engineering', 'Model training', 'Predictions'],
    learningOutcomes: ['ML basics', 'Time series analysis', 'Feature engineering', 'Model evaluation'],
    timeEstimate: '4-5 weeks',
  },
  {
    id: '9',
    title: 'Real-time Chat Application',
    description: 'Build a real-time messaging application with rooms, private messages, and file sharing capabilities.',
    category: 'WEBDEV',
    difficulty: 'Intermediate',
    technologies: ['Socket.io', 'Node.js', 'MongoDB', 'React'],
    features: ['Real-time messaging', 'Chat rooms', 'File sharing', 'User presence'],
    learningOutcomes: ['WebSockets', 'Real-time systems', 'Database design', 'File handling'],
    timeEstimate: '3-4 weeks',
  },
  {
    id: '10',
    title: 'Fitness Tracker App',
    description: 'Create a mobile fitness tracking application that monitors workouts, calories, and progress over time.',
    category: 'MOBILE',
    difficulty: 'Intermediate',
    technologies: ['React Native', 'Firebase', 'Chart.js', 'Expo'],
    features: ['Workout logging', 'Progress charts', 'Goal setting', 'Reminders'],
    learningOutcomes: ['Mobile development', 'State management', 'Data persistence', 'Charts'],
    timeEstimate: '4-5 weeks',
  },
  {
    id: '11',
    title: 'Chatbot with GPT',
    description: 'Build an intelligent chatbot using OpenAI GPT API that can answer questions and have natural conversations.',
    category: 'AI/ML',
    difficulty: 'Beginner',
    technologies: ['Python', 'OpenAI API', 'Flask', 'React'],
    features: ['Natural language processing', 'Context memory', 'Web interface', 'API integration'],
    learningOutcomes: ['AI APIs', 'Prompt engineering', 'Full-stack basics', 'UX design'],
    timeEstimate: '2-3 weeks',
  },
  {
    id: '12',
    title: 'Password Manager',
    description: 'Develop a secure password manager with encryption, password generation, and browser extension.',
    category: 'SECURITY',
    difficulty: 'Advanced',
    technologies: ['Electron', 'Node.js', 'SQLite', 'Crypto'],
    features: ['Password encryption', 'Password generator', 'Browser extension', 'Sync'],
    learningOutcomes: ['Cryptography', 'Desktop apps', 'Security best practices', 'Extensions'],
    timeEstimate: '5-6 weeks',
  },
];
