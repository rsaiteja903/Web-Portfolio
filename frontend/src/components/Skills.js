
import React from 'react';
import {
  Code2,
  BrainCircuit,
  Database,
  Cloud,
  Layers3,
  Settings,
  ShieldCheck,
  Workflow
} from 'lucide-react';

import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { useTheme } from '../contexts/ThemeContext';

const skillCategories = [
  {
    title: 'Generative AI & LLM Engineering',
    icon: BrainCircuit,
    skills: [
      'Generative AI',
      'LLM Applications',
      'Retrieval-Augmented Generation (RAG)',
      'LangGraph',
      'AI Agents',
      'Agentic Workflows',
      'Prompt Engineering',
      'Tool Calling',
      'Structured Outputs',
      'Embeddings',
      'Semantic Search',
      'LLM Evaluation',
      'Response Validation',
      'Guardrails',
      'pgvector'
    ]
  },
  {
    title: 'Programming Languages',
    icon: Code2,
    skills: [
      'Python',
      'Java',
      'JavaScript',
      'TypeScript',
      'SQL',
      'C',
      'Shell Scripting'
    ]
  },
  {
    title: 'Backend & Full Stack Development',
    icon: Layers3,
    skills: [
      'FastAPI',
      'Flask',
      'Spring Boot',
      'React.js',
      'Node.js',
      'REST APIs',
      'Microservices',
      'OAuth 2.0',
      'JWT',
      'Celery',
      'Redis',
      'Asynchronous Processing'
    ]
  },
  {
    title: 'Databases & Data Engineering',
    icon: Database,
    skills: [
      'PostgreSQL',
      'MySQL',
      'MongoDB',
      'Oracle',
      'Azure SQL',
      'Vector Databases',
      'pgvector',
      'Pandas',
      'ETL Pipelines',
      'Data Validation',
      'SQL Optimization'
    ]
  },
  {
    title: 'Cloud & DevOps',
    icon: Cloud,
    skills: [
      'Microsoft Azure',
      'Azure App Service',
      'Azure Functions',
      'Azure Storage',
      'Azure Key Vault',
      'AWS',
      'Docker',
      'GitHub Actions',
      'Jenkins',
      'CI/CD',
      'Git',
      'GitHub'
    ]
  },
  {
    title: 'AI Platforms & Tools',
    icon: Workflow,
    skills: [
      'OpenAI API',
      'GPT Models',
      'Azure OpenAI',
      'LLM Integration',
      'OCR',
      'Document Intelligence',
      'Financial Data APIs',
      'AI Workflow Automation'
    ]
  },
  {
    title: 'Software Engineering',
    icon: Settings,
    skills: [
      'System Design',
      'Object-Oriented Programming',
      'Distributed Systems',
      'Data Structures & Algorithms',
      'Unit Testing',
      'Integration Testing',
      'Test-Driven Development',
      'Code Reviews',
      'Root Cause Analysis',
      'Agile / Scrum'
    ]
  },
  {
    title: 'Security & Enterprise Engineering',
    icon: ShieldCheck,
    skills: [
      'Authentication',
      'Authorization',
      'OAuth 2.0',
      'JWT',
      'API Security',
      'Input Validation',
      'Error Handling',
      'Logging',
      'Production Monitoring',
      'Enterprise Integrations'
    ]
  }
];

const Skills = () => {
  const { isDark } = useTheme();

  return (
    <section
      id="skills"
      className={`py-20 ${
        isDark ? 'bg-gray-950' : 'bg-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center mb-16">
          <h2
            className={`text-4xl lg:text-5xl font-bold mb-4 ${
              isDark ? 'text-white' : 'text-gray-900'
            }`}
          >
            Skills &{' '}
            <span className="bg-gradient-to-r from-emerald-400 to-emerald-600 bg-clip-text text-transparent">
              Expertise
            </span>
          </h2>

          <p
            className={`text-lg max-w-2xl mx-auto ${
              isDark ? 'text-gray-400' : 'text-gray-600'
            }`}
          >
            Technologies and engineering skills used to build
            intelligent applications, scalable backend systems,
            and enterprise AI solutions.
          </p>
        </div>

        {/* Skill Categories */}
        <div className="grid md:grid-cols-2 gap-6">

          {skillCategories.map((category, index) => {
            const Icon = category.icon;

            return (
              <Card
                key={index}
                className={`p-7 transition-all duration-300 hover:border-emerald-500/50 hover:shadow-lg hover:shadow-emerald-500/10 ${
                  isDark
                    ? 'bg-gray-900/50 border-gray-800'
                    : 'bg-white border-gray-200'
                }`}
              >

                {/* Category Heading */}
                <div className="flex items-center gap-3 mb-6">

                  <div className="w-11 h-11 rounded-lg flex items-center justify-center bg-emerald-500/10 border border-emerald-500/20">
                    <Icon
                      size={23}
                      className="text-emerald-500"
                    />
                  </div>

                  <h3
                    className={`text-lg font-bold ${
                      isDark ? 'text-white' : 'text-gray-900'
                    }`}
                  >
                    {category.title}
                  </h3>

                </div>

                {/* Technology Badges */}
                <div className="flex flex-wrap gap-2">

                  {category.skills.map((skill, skillIndex) => (
                    <Badge
                      key={skillIndex}
                      variant="secondary"
                      className={`px-3 py-2 text-xs font-medium border transition-all duration-200 ${
                        isDark
                          ? 'bg-gray-800 text-gray-300 border-gray-700 hover:bg-emerald-500/10 hover:text-emerald-400 hover:border-emerald-500/40'
                          : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-300'
                      }`}
                    >
                      {skill}
                    </Badge>
                  ))}

                </div>

              </Card>
            );
          })}

        </div>

      </div>
    </section>
  );
};

export default Skills;
