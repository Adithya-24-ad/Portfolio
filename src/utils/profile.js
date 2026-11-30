import { Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

export const profile = {
  name: 'Adithya V',
  title: 'AI & Data Science Student | Data Science & Machine Learning',
  intro:
    'Passionate about data science and analytics, seeking an entry-level role to apply data-driven insights to real-world problems. Strong foundation in Python, Java programming, Tableau, and statistical analysis, with a focus on delivering actionable business intelligence through data visualization and predictive modeling.',
  email: 'adithyavelliyangiri24@gmail.com',
  phone: '+91 94890 36058',
  location: 'Nambiyur, India',
  portfolioUrl: '',
  resumeUrl: `${import.meta.env.BASE_URL}Adithya_V_Resume.pdf`,
  photoUrl: '',
  theme: 'Graphite / Lime',
  education: [
    {
      degree: 'B.Tech Artificial Intelligence & Data Science',
      institution: 'Nandha Engineering College',
      location: 'Perundurai, India',
      status: 'Present (Final Year) | CGPA: 7.51',
    },
    {
      degree: 'Higher Secondary Education (12th Grade)',
      institution: 'Kumutha Matriculation Higher Secondary School',
      location: 'Nambiyur, India',
      status: 'Percentage: 78.5%',
    },
  ],
  programmingLanguages: ['Java Programming', 'Python (Basic)'],
  frameworks: ['NumPy', 'Pandas'],
  databases: ['SQL — Data Extraction & Query Optimization'],
  tools: ['Tableau — Dashboard Design & Data Visualization'],
  softSkills: [
    'Problem-Solving',
    'Critical Thinking',
    'Team Collaboration',
    'Communication',
    'Time Management',
  ],
  certifications: [
    {
      title: 'Cloud Computing',
      issuer: 'NPTEL',
    },
    {
      title: 'Indoor Air Pollution',
      issuer: 'NPTEL',
    },
    {
      title: 'Tableau for Data Visualization and Analytics',
      issuer: 'Tableau',
    },
  ],
  internships: [
    {
      role: 'Data Science Intern',
      company: 'NxtLogic Software Solutions',
      start: '20 June 2025',
      end: '05 July 2025',
      highlights: [
        'Completed a 14-day internship focused on foundational data science concepts.',
        'Gained hands-on experience in Python-based data analysis and visualization.',
        'Applied machine learning techniques to small-scale datasets for insight generation.',
      ],
    },
    {
      role: 'Machine Learning Intern',
      company: 'Brainery Spot Technology',
      start: 'December 2025',
      end: 'January 2026',
      highlights: [
        'Learned core machine learning concepts, including data preprocessing, model training, and prediction techniques.',
        'Completed a sample machine learning project: analyzed data, trained a model, and evaluated its performance.',
      ],
    },
  ],
  projects: [
    {
      name: 'Smart Shoe for Foot Ulcer Detection',
      description:
        'A sensor-based foot-health monitoring concept focused on identifying ulcer-related risks early.',
      visual: 'sensor',
      tech: ['Vibration sensor', 'SpO₂ sensor', 'Moisture sensor', 'Real-time alerts'],
      highlights: [
        'Integrated vibration, SpO₂, and moisture sensors to monitor foot-health indicators.',
        'Designed real-time monitoring and alert generation for early detection of ulcer-related risks.',
      ],
    },
    {
      name: 'Weather Forecasting and Prediction System',
      description:
        'A machine learning model that uses sample weather data to predict future conditions and evaluate forecast performance.',
      visual: 'weather',
      tech: ['Machine learning', 'Weather data', 'MAE', 'MSE', 'Python'],
      highlights: [
        'Developed a machine learning model using sample weather data to predict future weather conditions.',
        'Evaluated performance with MAE and MSE, then visualized the results using Python.',
      ],
    },
    {
      name: 'AI-Based Infrastructure Crack Detection',
      description:
        'A computer-vision exploration into automated inspection of roads, walls, and bridges from image data.',
      visual: 'vision',
      tech: ['Computer vision', 'Image datasets', 'Deep learning'],
      highlights: [
        'Explored computer-vision techniques to identify cracks in roads, walls, and bridges using image data.',
        'Worked with image datasets and investigated deep-learning approaches for automated infrastructure inspection.',
      ],
    },
  ],
  achievements: [
    { title: 'State Level Silambam - 3rd Prize', issuer: 'Sports', description: 'Awarded 3rd place at the state Silambam championship.' },
    { title: 'District Level Volleyball - 3x Winner', issuer: 'Sports', description: 'Won district-level volleyball championship three times.' },
  ],
  codingProfiles: [
    {
      platform: 'LeetCode',
      title: 'LeetCode - adithya2429',
      url: 'https://leetcode.com/u/adithya2429/',
      username: 'adithya2429',
    },
  ],
  interests: [
    'Playing chess and other strategy-based games',
    'Playing cricket',
    'Exploring new technologies and analytical challenges',
  ],
  socials: [
    {
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/adithya-v-521606326/',
      icon: FaLinkedin,
    },
    {
      label: 'GitHub',
      url: 'https://github.com/Adithya-24-ad',
      icon: FaGithub,
    },
  ],
};

export const contactItems = [
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}`, icon: Mail },
  { label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}`, icon: Phone },
  { label: 'Location', value: profile.location, href: null, icon: MapPin },
  { label: 'GitHub', value: 'Adithya-24-ad', href: 'https://github.com/Adithya-24-ad', icon: Github },
  {
    label: 'LinkedIn',
    value: 'adithya-v-521606326',
    href: 'https://www.linkedin.com/in/adithya-v-521606326/',
    icon: Linkedin,
  },
];

export const navItems = [
  'About',
  'Skills',
  'Projects',
  'Experience',
  'Education',
  'Certifications',
  'Achievements',
  'Resume',
  'Contact',
];
