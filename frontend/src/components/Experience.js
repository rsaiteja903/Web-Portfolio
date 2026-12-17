
import React from 'react';
import {
  Briefcase,
  Calendar,
  MapPin,
  CheckCircle2
} from 'lucide-react';

import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { useTheme } from '../contexts/ThemeContext';

const experience = [
  {
    id: 1,
    title: 'Software Engineer – AI Specialist',
    company: 'Excelsior Energy Capital',
    duration: 'May 2026 – Present',
    location: 'Dallas, TX',
    responsibilities: [
      'Build Python-based LLM tools that transform unstructured financial and compliance documents into structured outputs using prompt engineering, structured outputs and partial-JSON parsing.',
      'Implement Retrieval-Augmented Generation (RAG) workflows using PostgreSQL, pgvector, embeddings, metadata filtering and semantic search to retrieve relevant investment and compliance information.',
      'Design agentic workflows using LangGraph to coordinate multi-step reasoning, tool execution, state management, validation, error handling and stakeholder notifications.',
      'Develop LLM evaluation and regression checks, response validation and observability practices with finance and legal stakeholders to assess output quality and production readiness.',
      'Build AI-powered dashboards consolidating project documents, financial models and operational datasets to support investment evaluation and business decisions.',
      'Package AI microservices using Docker and deploy through GitHub CI/CD pipelines, with Redis and Celery for asynchronous workloads.',
      'Engineer secure Python REST APIs with authentication, authorization, input validation, error handling and logging. Build Pandas and SQL pipelines to cleanse and validate operational datasets.'
    ],
    technologies: [
      'Python',
      'FastAPI',
      'Generative AI',
      'LLMs',
      'RAG',
      'LangGraph',
      'PostgreSQL',
      'pgvector',
      'Embeddings',
      'React',
      'Pandas',
      'Redis',
      'Celery',
      'Docker',
      'GitHub Actions'
    ]
  },
  {
    id: 2,
    title: 'Software Engineer',
    company: 'PNC Financial',
    duration: 'March 2025 – April 2026',
    location: 'United States',
    responsibilities: [
      'Integrated LLM capabilities into Azure-hosted financial applications using prompt engineering, structured outputs, response validation and deterministic checks.',
      'Built RAG workflows using Python, SQL, embeddings, semantic retrieval and contextual prompt construction to provide grounded financial information in enterprise applications.',
      'Implemented LangGraph agentic workflows with tool calling, state management, LLM evaluation and observability for traceable multi-step automation.',
      'Developed full-stack financial applications using Java, Spring Boot, Python, React and SQL on Microsoft Azure.',
      'Secured Python REST APIs using OAuth 2.0, JWT, input validation and error handling across enterprise financial services.',
      'Strengthened release quality through test-driven development, unit and regression testing, code reviews and CI/CD deployment gates.',
      'Investigated production issues across Java, Python, React, REST APIs and SQL using logs, reproducible tests and root-cause analysis.'
    ],
    technologies: [
      'Python',
      'Java',
      'Spring Boot',
      'React',
      'FastAPI',
      'Azure',
      'Generative AI',
      'RAG',
      'LangGraph',
      'PostgreSQL',
      'SQL',
      'OAuth 2.0',
      'JWT',
      'REST APIs',
      'CI/CD'
    ]
  },
  {
    id: 3,
    title: 'Software Engineer',
    company: 'Model N',
    duration: 'September 2021 – January 2024',
    location: 'India',
    responsibilities: [
      'Automated production debugging with reusable Python diagnostics, reducing mean time to resolution by 30% and speeding up incident recovery.',
      'Developed enterprise applications using Java, Spring Boot, Python, React and SQL, building modular and reusable service components.',
      'Engineered secure REST APIs with OAuth 2.0, authorization, input validation and error handling while optimizing SQL query performance.',
      'Built and maintained CI/CD pipelines using Git and Jenkins for automated testing and deployment.',
      'Contributed to test-driven development, code reviews and Scrum activities, coordinating sprint planning, releases, dependencies and defect resolution.',
      'Resolved production incidents through log analysis, API tracing, database queries and performance investigation.'
    ],
    technologies: [
      'Java',
      'Spring Boot',
      'Python',
      'React',
      'JavaScript',
      'SQL',
      'REST APIs',
      'OAuth 2.0',
      'Git',
      'Jenkins',
      'CI/CD',
      'Agile',
      'TDD'
    ]
  }
];

const Experience = () => {
  const { isDark } = useTheme();

  return (
    <section
      id="experience"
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
            Work{' '}
            <span className="bg-gradient-to-r from-emerald-400 to-emerald-600 bg-clip-text text-transparent">
              Experience
            </span>
          </h2>

          <p
            className={`text-lg max-w-2xl mx-auto ${
              isDark ? 'text-gray-400' : 'text-gray-600'
            }`}
          >
            Building enterprise software, intelligent AI applications
            and scalable backend systems.
          </p>
        </div>

        {/* Experience Cards */}
        <div className="space-y-8">
          {experience.map((exp) => (
            <Card
              key={exp.id}
              className={`p-6 lg:p-8 hover:border-emerald-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/10 ${
                isDark
                  ? 'bg-gray-900/50 border-gray-800'
                  : 'bg-white border-gray-200'
              }`}
            >
              <div className="flex flex-col lg:flex-row gap-6">

                {/* Company Icon */}
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-gradient-to-br from-emerald-500/20 to-emerald-700/20 rounded-lg flex items-center justify-center border border-emerald-500/30">
                    <Briefcase
                      className="text-emerald-400"
                      size={30}
                    />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1">

                  {/* Header */}
                  <div className="mb-5">
                    <h3
                      className={`text-xl lg:text-2xl font-bold mb-2 ${
                        isDark ? 'text-white' : 'text-gray-900'
                      }`}
                    >
                      {exp.title}
                    </h3>

                    <p className="text-emerald-500 text-lg font-semibold mb-3">
                      {exp.company}
                    </p>

                    <div className="flex flex-wrap gap-4 text-sm">
                      <div
                        className={`flex items-center gap-2 ${
                          isDark ? 'text-gray-400' : 'text-gray-600'
                        }`}
                      >
                        <Calendar size={16} />
                        <span>{exp.duration}</span>
                      </div>

                      <div
                        className={`flex items-center gap-2 ${
                          isDark ? 'text-gray-400' : 'text-gray-600'
                        }`}
                      >
                        <MapPin size={16} />
                        <span>{exp.location}</span>
                      </div>
                    </div>
                  </div>

                  {/* Responsibilities */}
                  <div className="mb-6">
                    <h4
                      className={`font-semibold mb-3 ${
                        isDark ? 'text-white' : 'text-gray-900'
                      }`}
                    >
                      Key Responsibilities & Achievements
                    </h4>

                    <ul className="space-y-3">
                      {exp.responsibilities.map((resp, index) => (
                        <li
                          key={index}
                          className={`flex items-start gap-3 text-sm leading-relaxed ${
                            isDark ? 'text-gray-400' : 'text-gray-600'
                          }`}
                        >
                          <CheckCircle2
                            className="text-emerald-400 flex-shrink-0 mt-0.5"
                            size={17}
                          />
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technologies */}
                  <div>
                    <h4
                      className={`font-semibold mb-3 ${
                        isDark ? 'text-white' : 'text-gray-900'
                      }`}
                    >
                      Technologies Used
                    </h4>

                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, index) => (
                        <Badge
                          key={index}
                          variant="secondary"
                          className="bg-emerald-500/10 text-emerald-500 border border-emerald-500/30 hover:bg-emerald-500/20 transition-colors duration-300"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>

                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
