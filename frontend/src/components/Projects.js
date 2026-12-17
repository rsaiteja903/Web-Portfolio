
import React, { useState } from 'react';
import {
  ExternalLink,
  Github,
  ChevronDown,
  ChevronUp,
  BrainCircuit,
  TrendingUp
} from 'lucide-react';

import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { useTheme } from '../contexts/ThemeContext';

const projects = [
  {
    id: 1,
    title: 'RenewableIQ – AI-Powered Investment Intelligence',
    category: 'AI / Financial Analytics',
    image: '/images/renewableiq.png',
    description:
      'An AI-powered investment analytics platform for evaluating renewable energy projects through financial modeling, energy market intelligence, and LLM-powered insights.',
    longDescription:
      'RenewableIQ combines renewable energy market data, financial modeling, interactive dashboards, and generative AI to help investment teams evaluate project economics and market conditions. It integrates external energy and economic datasets with project-level financial assumptions to provide a unified investment analysis experience.',
    features: [
      'Integrated EIA and FRED APIs to retrieve energy market and economic indicators.',
      'Implemented IRR, NPV, and Levelized Cost of Energy (LCOE) financial calculations.',
      'Developed Monte Carlo simulation capabilities to evaluate investment scenarios and financial uncertainty.',
      'Built interactive React dashboards for project economics, market trends, and investment comparisons.',
      'Integrated an LLM-powered assistant to answer investment questions using financial and operational context.',
      'Developed Python backend APIs and PostgreSQL data management.'
    ],
    technologies: [
      'Python',
      'FastAPI',
      'React',
      'PostgreSQL',
      'Pandas',
      'EIA API',
      'FRED API',
      'Generative AI',
      'LLM'
    ],
    github: '',
    demo: ''
  },
  {
    id: 2,
    title: 'SmartExpense AI – Intelligent Financial Document Processing',
    category: 'GenAI / FinTech',
    image: '/images/smartexpense.png',
    description:
      'An intelligent expense management application that uses OCR and generative AI to extract, structure, categorize, and analyze financial information from receipts and invoices.',
    longDescription:
      'SmartExpense AI combines optical character recognition with large language models to transform unstructured financial documents into structured transaction records. The application provides expense tracking, transaction categorization, validation, and interactive financial summaries through a full-stack interface.',
    features: [
      'Extracted transaction details from uploaded receipts and invoices using OCR.',
      'Integrated OpenAI GPT-4o-mini to convert unstructured extracted text into structured financial records.',
      'Implemented validation and error-handling workflows to improve extraction reliability.',
      'Developed FastAPI REST endpoints for transaction processing and expense management.',
      'Used MongoDB for storing and retrieving financial transaction records.',
      'Built a React dashboard for spending patterns, expense categories, and financial summaries.'
    ],
    technologies: [
      'Python',
      'FastAPI',
      'React',
      'MongoDB',
      'OCR',
      'OpenAI GPT-4o-mini',
      'REST APIs'
    ],
    github: '',
    demo: ''
  }
];

const Projects = () => {
  const [expandedProject, setExpandedProject] = useState(null);
  const { isDark } = useTheme();

  const toggleProject = (id) => {
    setExpandedProject(
      expandedProject === id ? null : id
    );
  };

  return (
    <section
      id="projects"
      className={`py-20 ${
        isDark ? 'bg-gray-900' : 'bg-gray-100'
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
            Featured{' '}
            <span className="bg-gradient-to-r from-emerald-400 to-emerald-600 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>

          <p
            className={`text-lg max-w-2xl mx-auto ${
              isDark ? 'text-gray-400' : 'text-gray-600'
            }`}
          >
            Building intelligent applications at the intersection
            of AI, financial technology, and software engineering.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">

          {projects.map((project) => (
            <Card
              key={project.id}
              className={`overflow-hidden group hover:border-emerald-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/10 ${
                isDark
                  ? 'bg-gray-800/50 border-gray-700'
                  : 'bg-white border-gray-200'
              }`}
            >

              {/* Project Image */}
              <div className="relative h-52 overflow-hidden bg-gradient-to-br from-gray-800 to-gray-950">
                <img
                  src={project.image}
                  alt={project.title}
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-gray-950/90 via-gray-950/30 to-transparent" />

                <div className="absolute bottom-4 left-5 flex items-center gap-2">
                  {project.id === 1 ? (
                    <TrendingUp className="text-emerald-400" size={22} />
                  ) : (
                    <BrainCircuit className="text-emerald-400" size={22} />
                  )}

                  <span className="text-white text-sm font-semibold">
                    {project.category}
                  </span>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">

                <h3
                  className={`text-xl font-bold mb-3 group-hover:text-emerald-500 transition-colors ${
                    isDark ? 'text-white' : 'text-gray-900'
                  }`}
                >
                  {project.title}
                </h3>

                <p
                  className={`text-sm mb-4 leading-relaxed ${
                    isDark ? 'text-gray-400' : 'text-gray-600'
                  }`}
                >
                  {project.description}
                </p>

                {/* Expanded Details */}
                {expandedProject === project.id && (
                  <div className="mb-5 space-y-4">

                    <p
                      className={`text-sm leading-relaxed ${
                        isDark ? 'text-gray-400' : 'text-gray-600'
                      }`}
                    >
                      {project.longDescription}
                    </p>

                    <div>
                      <h4
                        className={`font-semibold text-sm mb-3 ${
                          isDark ? 'text-white' : 'text-gray-900'
                        }`}
                      >
                        Key Features
                      </h4>

                      <ul className="space-y-2">
                        {project.features.map((feature, index) => (
                          <li
                            key={index}
                            className={`text-sm flex items-start gap-2 ${
                              isDark ? 'text-gray-400' : 'text-gray-600'
                            }`}
                          >
                            <span className="text-emerald-400 mt-0.5">
                              ✓
                            </span>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                  </div>
                )}

                {/* Technologies */}
                <div className="mb-5">
                  <h4
                    className={`font-semibold text-sm mb-3 ${
                      isDark ? 'text-white' : 'text-gray-900'
                    }`}
                  >
                    Technologies
                  </h4>

                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, index) => (
                      <Badge
                        key={index}
                        variant="secondary"
                        className="bg-emerald-500/10 text-emerald-500 border border-emerald-500/30 text-xs"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-3">

                  <Button
                    onClick={() => toggleProject(project.id)}
                    variant="outline"
                    className={`flex-1 text-sm ${
                      isDark
                        ? 'border-gray-700 text-gray-300 hover:bg-gray-800 hover:text-emerald-400'
                        : 'border-gray-300 text-gray-700 hover:bg-gray-100 hover:text-emerald-600'
                    }`}
                  >
                    {expandedProject === project.id ? (
                      <>
                        Less Details
                        <ChevronUp size={16} className="ml-2" />
                      </>
                    ) : (
                      <>
                        More Details
                        <ChevronDown size={16} className="ml-2" />
                      </>
                    )}
                  </Button>

                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.title} source code`}
                      className={`p-2.5 border rounded-md transition-all ${
                        isDark
                          ? 'border-gray-700 text-gray-300 hover:text-emerald-400 hover:border-emerald-500'
                          : 'border-gray-300 text-gray-700 hover:text-emerald-600 hover:border-emerald-500'
                      }`}
                    >
                      <Github size={18} />
                    </a>
                  )}

                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.title} live demo`}
                      className={`p-2.5 border rounded-md transition-all ${
                        isDark
                          ? 'border-gray-700 text-gray-300 hover:text-emerald-400 hover:border-emerald-500'
                          : 'border-gray-300 text-gray-700 hover:text-emerald-600 hover:border-emerald-500'
                      }`}
                    >
                      <ExternalLink size={18} />
                    </a>
                  )}

                </div>
              </div>
            </Card>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Projects;
