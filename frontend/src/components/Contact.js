
import React, { useState } from 'react';
import {
  Mail,
  Linkedin,
  Github,
  Send,
  MapPin,
  Phone,
} from 'lucide-react';

import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { toast } from '../hooks/use-toast';
import { useTheme } from '../contexts/ThemeContext';
import axios from 'axios';

const personalInfo = {
  email: 'rsaiteja301@gmail.com',
  linkedin: 'https://www.linkedin.com/in/sai-teja-rajaboyina/',
  github: '', // Add your GitHub URL
  phone: '+19406296780',
  phoneDisplay: '+1 (940) 629-6780',
  location: 'Denton, Texas, USA',
};

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = BACKEND_URL ? `${BACKEND_URL}/api` : null;

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const { isDark } = useTheme();

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!API) {
      toast({
        title: 'Contact form unavailable',
        description:
          'Please email me directly at rsaiteja301@gmail.com.',
        variant: 'destructive',
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await axios.post(`${API}/contact`, formData);

      if (response.data.success) {
        toast({
          title: 'Message sent successfully!',
          description:
            "Thanks for reaching out. I'll get back to you as soon as possible.",
        });

        setFormData({
          name: '',
          email: '',
          subject: '',
          message: '',
        });
      } else {
        throw new Error('The message could not be sent.');
      }
    } catch (error) {
      console.error('Contact form error:', error);

      toast({
        title: 'Unable to send message',
        description:
          error.response?.data?.detail ||
          error.message ||
          'Please try again or contact me directly by email.',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass = `w-full ${
    isDark
      ? 'bg-gray-900 border-gray-700 text-white placeholder:text-gray-500 focus:border-emerald-500'
      : 'bg-white border-gray-300 text-gray-900 placeholder:text-gray-400 focus:border-emerald-500'
  }`;

  const textColor = isDark ? 'text-gray-400' : 'text-gray-600';
  const headingColor = isDark ? 'text-white' : 'text-gray-900';

  const contactItems = [
    {
      label: 'Email',
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
      icon: Mail,
    },
    {
      label: 'LinkedIn',
      value: 'Connect with me',
      href: personalInfo.linkedin,
      icon: Linkedin,
      external: true,
    },
    {
      label: 'Phone',
      value: personalInfo.phoneDisplay,
      href: `tel:${personalInfo.phone}`,
      icon: Phone,
    },
    {
      label: 'Location',
      value: personalInfo.location,
      icon: MapPin,
    },
  ];

  if (personalInfo.github) {
    contactItems.push({
      label: 'GitHub',
      value: 'View my GitHub profile',
      href: personalInfo.github,
      icon: Github,
      external: true,
    });
  }

  return (
    <section
      id="contact"
      className={`py-20 ${
        isDark ? 'bg-gray-900' : 'bg-gray-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center mb-16">
          <h2
            className={`text-4xl lg:text-5xl font-bold mb-4 ${headingColor}`}
          >
            Get In{' '}
            <span className="bg-gradient-to-r from-emerald-400 to-emerald-600 bg-clip-text text-transparent">
              Touch
            </span>
          </h2>

          <p className={`text-lg max-w-2xl mx-auto ${textColor}`}>
            Have a question, an interesting opportunity, or a project in mind?
            I'd be happy to hear from you.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">

          {/* Contact Information */}
          <div className="space-y-8">

            <div>
              <h3 className={`text-2xl font-bold mb-6 ${headingColor}`}>
                Let's Connect
              </h3>

              <p className={`leading-relaxed ${textColor}`}>
                I'm always open to connecting with fellow developers,
                discussing new ideas, and exploring opportunities to build
                useful technology. Feel free to reach out through any of
                the channels below.
              </p>
            </div>

            {/* Contact Cards */}
            <div className="space-y-4">
              {contactItems.map((item) => {
                const Icon = item.icon;

                return (
                  <Card
                    key={item.label}
                    className={`p-6 hover:border-emerald-500/50 transition-all duration-300 group ${
                      isDark
                        ? 'bg-gray-800/50 border-gray-700'
                        : 'bg-white border-gray-200'
                    }`}
                  >
                    <div className="flex items-center gap-4">

                      <div className="p-3 bg-emerald-500/10 rounded-lg group-hover:bg-emerald-500/20 transition-colors duration-300">
                        <Icon className="text-emerald-400" size={24} />
                      </div>

                      <div className="min-w-0">
                        <p className={`text-sm ${textColor}`}>
                          {item.label}
                        </p>

                        {item.href ? (
                          <a
                            href={item.href}
                            target={item.external ? '_blank' : undefined}
                            rel={
                              item.external
                                ? 'noopener noreferrer'
                                : undefined
                            }
                            className={`break-all hover:text-emerald-500 transition-colors duration-300 ${headingColor}`}
                          >
                            {item.value}
                          </a>
                        ) : (
                          <p className={headingColor}>
                            {item.value}
                          </p>
                        )}
                      </div>

                    </div>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Contact Form */}
          <Card
            className={`p-8 ${
              isDark
                ? 'bg-gray-800/50 border-gray-700'
                : 'bg-white border-gray-200'
            }`}
          >
            <h3 className={`text-2xl font-bold mb-2 ${headingColor}`}>
              Send Me a Message
            </h3>

            <p className={`text-sm mb-6 ${textColor}`}>
              Fill out the form and I'll get back to you.
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">

              {/* Name */}
              <div>
                <label
                  htmlFor="name"
                  className={`block mb-2 text-sm ${textColor}`}
                >
                  Your Name
                </label>

                <Input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                  maxLength={100}
                  className={inputClass}
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className={`block mb-2 text-sm ${textColor}`}
                >
                  Your Email
                </label>

                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email address"
                  required
                  maxLength={254}
                  className={inputClass}
                />
              </div>

              {/* Subject */}
              <div>
                <label
                  htmlFor="subject"
                  className={`block mb-2 text-sm ${textColor}`}
                >
                  Subject
                </label>

                <Input
                  id="subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="What would you like to discuss?"
                  required
                  maxLength={150}
                  className={inputClass}
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className={`block mb-2 text-sm ${textColor}`}
                >
                  Message
                </label>

                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  required
                  maxLength={5000}
                  rows={5}
                  className={`resize-none ${inputClass}`}
                />
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-6 text-lg group transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}

                {!isSubmitting && (
                  <Send
                    className="ml-2 group-hover:translate-x-1 transition-transform duration-300"
                    size={20}
                  />
                )}
              </Button>

            </form>
          </Card>

        </div>
      </div>
    </section>
  );
};

export default Contact;
