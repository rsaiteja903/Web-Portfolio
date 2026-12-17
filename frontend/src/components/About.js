
import React from 'react';
import { GraduationCap, Calendar, MapPin, Award } from 'lucide-react';
import { Card } from './ui/card';
import { useTheme } from '../contexts/ThemeContext';

const education = [
  {
    id: 1,
    degree: 'Master of Science in Computer Science',
    institution: 'University of North Texas',
    duration: 'December 2025',
    location: 'Denton, Texas, USA',
    gpa: '3.909 / 4.0',
    description:
      'Completed graduate studies in computer science, building practical knowledge in software engineering, data technologies, and modern computing. Strengthened my ability to solve technical problems and develop software solutions.',
  },
  {
    id: 2,
    degree: 'Bachelor of Engineering in Electronics and Communication',
    institution: 'Chaitanya Bharathi Institute of Technology',
    duration: '2021',
    location: 'India',
    gpa: '',
    description:
      'Built a strong foundation in engineering, programming, and problem-solving. This experience helped develop my interest in software development and technology.',
  },
];

const About = () => {
  const { isDark } = useTheme();

  return (
    <section
      id="about"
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
            About{' '}
            <span className="bg-gradient-to-r from-emerald-400 to-emerald-600 bg-clip-text text-transparent">
              Me
            </span>
          </h2>

          <p
            className={`text-lg max-w-2xl mx-auto ${
              isDark ? 'text-gray-400' : 'text-gray-600'
            }`}
          >
            My academic background and the experiences that shaped my journey
            in software engineering.
          </p>
        </div>

        {/* Education Timeline */}
        <div className="relative">

          {/* Vertical Timeline Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-emerald-500 via-emerald-600 to-transparent hidden lg:block"></div>

          {/* Education Cards */}
          <div className="space-y-12">
            {education.map((edu, index) => (
              <div
                key={edu.id}
                className={`relative flex items-center ${
                  index % 2 === 0
                    ? 'lg:flex-row'
                    : 'lg:flex-row-reverse'
                } flex-col`}
              >

                {/* Timeline Dot */}
                <div className="absolute left-1/2 transform -translate-x-1/2 hidden lg:block">
                  <div
                    className={`w-4 h-4 bg-emerald-500 rounded-full border-4 shadow-lg shadow-emerald-500/50 ${
                      isDark
                        ? 'border-gray-900'
                        : 'border-gray-100'
                    }`}
                  ></div>
                </div>

                {/* Education Card */}
                <div
                  className={`w-full lg:w-5/12 ${
                    index % 2 === 0
                      ? 'lg:pr-12'
                      : 'lg:pl-12'
                  }`}
                >
                  <Card
                    className={`p-6 hover:border-emerald-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/10 hover:scale-105 ${
                      isDark
                        ? 'bg-gray-800/50 border-gray-700'
                        : 'bg-white border-gray-200'
                    }`}
                  >
                    <div className="flex items-start gap-4">

                      {/* Education Icon */}
                      <div className="p-3 bg-emerald-500/10 rounded-lg shrink-0">
                        <GraduationCap
                          className="text-emerald-400"
                          size={24}
                        />
                      </div>

                      <div className="flex-1 min-w-0">

                        {/* Degree */}
                        <h3
                          className={`text-xl font-bold mb-2 ${
                            isDark
                              ? 'text-white'
                              : 'text-gray-900'
                          }`}
                        >
                          {edu.degree}
                        </h3>

                        {/* Institution */}
                        <p className="text-emerald-500 font-medium mb-3">
                          {edu.institution}
                        </p>

                        {/* Education Details */}
                        <div className="flex flex-wrap gap-4 mb-3 text-sm">

                          <div
                            className={`flex items-center gap-2 ${
                              isDark
                                ? 'text-gray-400'
                                : 'text-gray-600'
                            }`}
                          >
                            <Calendar size={16} />
                            <span>{edu.duration}</span>
                          </div>

                          <div
                            className={`flex items-center gap-2 ${
                              isDark
                                ? 'text-gray-400'
                                : 'text-gray-600'
                            }`}
                          >
                            <MapPin size={16} />
                            <span>{edu.location}</span>
                          </div>

                          {edu.gpa && (
                            <div
                              className={`flex items-center gap-2 ${
                                isDark
                                  ? 'text-gray-400'
                                  : 'text-gray-600'
                              }`}
                            >
                              <Award size={16} />
                              <span>GPA: {edu.gpa}</span>
                            </div>
                          )}

                        </div>

                        {/* Description */}
                        <p
                          className={`text-sm leading-relaxed ${
                            isDark
                              ? 'text-gray-400'
                              : 'text-gray-600'
                          }`}
                        >
                          {edu.description}
                        </p>

                      </div>
                    </div>
                  </Card>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
