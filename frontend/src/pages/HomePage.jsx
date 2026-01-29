import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { portfolioData as mockData } from '../data/mock';
import axios from 'axios';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Separator } from '../components/ui/separator';
import { 
  Mail, Phone, Linkedin, ExternalLink, 
  Award, CheckCircle, Lightbulb, ArrowRight,
  Briefcase, Users, Globe, TrendingUp, Menu, X
} from 'lucide-react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const HomePage = () => {
  const [activeSection, setActiveSection] = useState('hero');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [portfolioData, setPortfolioData] = useState(mockData);
  const [loading, setLoading] = useState(true);

  // Load portfolio data from backend
  useEffect(() => {
    loadPortfolioData();
  }, []);

  const loadPortfolioData = async () => {
    try {
      const response = await axios.get(`${API}/portfolio/`);
      setPortfolioData(response.data);
    } catch (error) {
      console.error('Error loading portfolio:', error);
      // Keep using mock data if API fails
      setPortfolioData(mockData);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'about', 'projects', 'process', 'experience'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false); // Close mobile menu after navigation
    }
  };

  const getCertIcon = (iconName) => {
    const icons = {
      Award: Award,
      CheckCircle: CheckCircle,
      Lightbulb: Lightbulb
    };
    const Icon = icons[iconName] || Award;
    return <Icon className="w-5 h-5" />;
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="text-2xl font-bold text-neutral-900">
              {portfolioData.personal.name.split(' ')[0]}
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              <button
                onClick={() => scrollToSection('about')}
                className={`text-sm font-medium transition-colors ${
                  activeSection === 'about' ? 'text-blue-600' : 'text-neutral-600 hover:text-neutral-900'
                }`}
              >
                About
              </button>
              <button
                onClick={() => scrollToSection('projects')}
                className={`text-sm font-medium transition-colors ${
                  activeSection === 'projects' ? 'text-blue-600' : 'text-neutral-600 hover:text-neutral-900'
                }`}
              >
                Projects
              </button>
              <button
                onClick={() => scrollToSection('process')}
                className={`text-sm font-medium transition-colors ${
                  activeSection === 'process' ? 'text-blue-600' : 'text-neutral-600 hover:text-neutral-900'
                }`}
              >
                Process
              </button>
              <button
                onClick={() => scrollToSection('experience')}
                className={`text-sm font-medium transition-colors ${
                  activeSection === 'experience' ? 'text-blue-600' : 'text-neutral-600 hover:text-neutral-900'
                }`}
              >
                Experience
              </button>
              <Button
                onClick={() => scrollToSection('contact')}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                Get in Touch
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-neutral-900 hover:bg-neutral-100 rounded-lg transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Navigation Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 pb-4 border-t border-neutral-200 pt-4">
              <div className="flex flex-col gap-4">
                <button
                  onClick={() => scrollToSection('about')}
                  className={`text-left text-base font-medium transition-colors py-2 ${
                    activeSection === 'about' ? 'text-blue-600' : 'text-neutral-600 hover:text-neutral-900'
                  }`}
                >
                  About
                </button>
                <button
                  onClick={() => scrollToSection('projects')}
                  className={`text-left text-base font-medium transition-colors py-2 ${
                    activeSection === 'projects' ? 'text-blue-600' : 'text-neutral-600 hover:text-neutral-900'
                  }`}
                >
                  Projects
                </button>
                <button
                  onClick={() => scrollToSection('process')}
                  className={`text-left text-base font-medium transition-colors py-2 ${
                    activeSection === 'process' ? 'text-blue-600' : 'text-neutral-600 hover:text-neutral-900'
                  }`}
                >
                  Process
                </button>
                <button
                  onClick={() => scrollToSection('experience')}
                  className={`text-left text-base font-medium transition-colors py-2 ${
                    activeSection === 'experience' ? 'text-blue-600' : 'text-neutral-600 hover:text-neutral-900'
                  }`}
                >
                  Experience
                </button>
                <Button
                  onClick={() => scrollToSection('contact')}
                  className="bg-blue-600 hover:bg-blue-700 text-white w-full"
                >
                  Get in Touch
                </Button>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-sm font-medium mb-6">
                <span className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></span>
                Available for new projects
              </div>
              <h1 className="text-6xl md:text-7xl font-bold text-neutral-900 leading-tight mb-6">
                Design Leader &<br />UX Strategist
              </h1>
              <p className="text-xl text-neutral-600 mb-8 leading-relaxed">
                {portfolioData.personal.tagline}
              </p>
              <p className="text-lg text-neutral-500 mb-10 leading-relaxed">
                {portfolioData.personal.bio}
              </p>
              <div className="flex flex-wrap gap-4">
                <Button
                  onClick={() => scrollToSection('projects')}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg"
                >
                  View My Work <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <Button
                  onClick={() => scrollToSection('contact')}
                  variant="outline"
                  className="border-2 border-neutral-900 text-neutral-900 hover:bg-neutral-900 hover:text-white px-8 py-6 text-lg"
                >
                  Contact Me
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="grid grid-cols-2 gap-6">
                <Card className="p-6 bg-gradient-to-br from-blue-50 to-blue-100 border-none">
                  <div className="text-4xl font-bold text-blue-600 mb-2">
                    {portfolioData?.stats?.[0]?.value || portfolioData?.personal?.yearsExperience || "24+"}
                  </div>
                  <div className="text-sm text-neutral-600 font-medium">
                    {portfolioData?.stats?.[0]?.label || "Years Experience"}
                  </div>
                </Card>
                <Card className="p-6 bg-gradient-to-br from-teal-50 to-teal-100 border-none">
                  <div className="text-4xl font-bold text-teal-600 mb-2">
                    {portfolioData?.stats?.[1]?.value || portfolioData?.personal?.projectsCompleted || "100+"}
                  </div>
                  <div className="text-sm text-neutral-600 font-medium">
                    {portfolioData?.stats?.[1]?.label || "Projects Completed"}
                  </div>
                </Card>
                <Card className="p-6 bg-gradient-to-br from-purple-50 to-purple-100 border-none">
                  <div className="text-4xl font-bold text-purple-600 mb-2">
                    {portfolioData?.stats?.[2]?.value || portfolioData?.personal?.clientsSatisfied || "50+"}
                  </div>
                  <div className="text-sm text-neutral-600 font-medium">
                    {portfolioData?.stats?.[2]?.label || "Happy Clients"}
                  </div>
                </Card>
                <Card className="p-6 bg-gradient-to-br from-orange-50 to-orange-100 border-none">
                  <div className="text-4xl font-bold text-orange-600 mb-2">
                    {portfolioData?.stats?.[3]?.value || "12+"}
                  </div>
                  <div className="text-sm text-neutral-600 font-medium">
                    {portfolioData?.stats?.[3]?.label || "Countries Served"}
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About & Philosophy Section */}
      <section id="about" className="py-20 px-6 bg-neutral-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-4xl font-bold text-neutral-900 mb-6">
                {portfolioData?.philosophy?.title || "Design Philosophy"}
              </h2>
              <p className="text-lg text-neutral-600 leading-relaxed mb-8">
                {portfolioData?.philosophy?.description || "Creating user-centered designs that translate user and business needs into innovative products."}
              </p>
              <img
                src="https://images.unsplash.com/photo-1587440871875-191322ee64b0"
                alt="Design Process"
                className="w-full h-64 object-cover rounded-lg"
              />
            </div>
            <div className="grid grid-cols-1 gap-6">
              {(portfolioData?.philosophy?.principles || []).map((principle, index) => (
                <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                  <h3 className="text-xl font-bold text-neutral-900 mb-3">
                    {principle.title}
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    {principle.description}
                  </p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section id="projects" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-neutral-900 mb-4">
              Featured Case Studies
            </h2>
            <p className="text-xl text-neutral-600">
              Exploring design challenges and innovative solutions
            </p>
          </div>

          <div className="space-y-24">
            {(portfolioData?.featuredProjects || []).map((project, index) => (
              <div
                key={project.id}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? 'lg:grid-flow-dense' : ''
                }`}
              >
                <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                  <div className="flex items-center gap-3 mb-4">
                    <Badge variant="secondary" className="text-sm">
                      {project.category}
                    </Badge>
                    <span className="text-sm text-neutral-500">{project.year}</span>
                  </div>
                  <h3 className="text-4xl font-bold text-neutral-900 mb-3">
                    {project.title}
                  </h3>
                  <p className="text-xl text-neutral-600 mb-6">
                    {project.subtitle}
                  </p>
                  <p className="text-neutral-700 leading-relaxed mb-6">
                    {project.overview.challenge}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.tags.map((tag, tagIndex) => (
                      <Badge key={tagIndex} variant="outline">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <Link to={`/project/${project.slug}`}>
                    <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                      View Case Study <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </Link>
                </div>
                <div className={index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}>
                  <img
                    src={project.thumbnail}
                    alt={project.title}
                    className="w-full h-96 object-cover rounded-lg shadow-2xl"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Design Process Section */}
      <section id="process" className="py-20 px-6 bg-neutral-900 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4">
              {portfolioData.designProcess.title}
            </h2>
            <p className="text-xl text-neutral-300">
              {portfolioData.designProcess.description}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {portfolioData.designProcess.steps.map((step, index) => (
              <Card key={index} className="p-8 bg-neutral-800 border-neutral-700">
                <div className="text-5xl font-bold text-blue-500 mb-4">
                  {step.number}
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">
                  {step.title}
                </h3>
                <p className="text-neutral-300 mb-6 leading-relaxed">
                  {step.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {step.activities.map((activity, actIndex) => (
                    <Badge key={actIndex} variant="secondary" className="bg-neutral-700 text-neutral-200">
                      {activity}
                    </Badge>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-neutral-900 mb-4">
              Professional Journey
            </h2>
            <p className="text-xl text-neutral-600">
              {portfolioData.personal.yearsExperience} years of creating impactful user experiences
            </p>
          </div>

          <div className="space-y-8">
            {portfolioData.experience.map((exp, index) => (
              <Card key={index} className="p-8 hover:shadow-lg transition-shadow">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-neutral-900 mb-2">
                      {exp.role}
                    </h3>
                    <div className="text-lg text-blue-600 font-semibold mb-1">
                      {exp.company}
                    </div>
                    <div className="text-sm text-neutral-500">
                      {exp.location}
                    </div>
                  </div>
                  <div className="mt-4 md:mt-0 text-right">
                    <div className="text-sm font-medium text-neutral-600">
                      {exp.period}
                    </div>
                    <Badge variant="secondary" className="mt-2">
                      {exp.duration}
                    </Badge>
                  </div>
                </div>
                <p className="text-neutral-700 mb-4 leading-relaxed">
                  {exp.description}
                </p>
                <div className="space-y-2">
                  {exp.achievements.map((achievement, achIndex) => (
                    <div key={achIndex} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                      <span className="text-neutral-700">{achievement}</span>
                    </div>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-20 px-6 bg-neutral-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-neutral-900 mb-4">
              Skills & Expertise
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {portfolioData.skills.categories.map((category, index) => (
              <Card key={index} className="p-8">
                <h3 className="text-2xl font-bold text-neutral-900 mb-6">
                  {category.name}
                </h3>
                <div className="space-y-4">
                  {category.items.map((skill, skillIndex) => (
                    <div key={skillIndex}>
                      <div className="flex justify-between mb-2">
                        <span className="text-neutral-700 font-medium">{skill.name}</span>
                        <span className="text-neutral-500 text-sm">{skill.level}%</span>
                      </div>
                      <div className="h-2 bg-neutral-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-blue-600 rounded-full transition-all duration-1000"
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-neutral-900 mb-4">
              Certifications & Recognition
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {portfolioData.certifications.map((cert, index) => (
              <Card key={index} className="p-6 text-center hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  {getCertIcon(cert.icon)}
                </div>
                <h4 className="font-bold text-neutral-900 mb-2 text-sm">
                  {cert.name}
                </h4>
                <p className="text-xs text-neutral-600 mb-1">{cert.issuer}</p>
                <p className="text-xs text-neutral-500">{cert.year}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-6 bg-blue-600">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-white mb-4">
              What Clients Say
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {portfolioData.testimonials.map((testimonial, index) => (
              <Card key={index} className="p-8">
                <p className="text-neutral-700 italic mb-6 leading-relaxed">
                  "{testimonial.quote}"
                </p>
                <Separator className="mb-4" />
                <div>
                  <div className="font-bold text-neutral-900">
                    {testimonial.author}
                  </div>
                  <div className="text-sm text-neutral-600">
                    {testimonial.role}
                  </div>
                  <div className="text-sm text-blue-600 font-medium">
                    {testimonial.company}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-bold text-neutral-900 mb-6">
            Let's Work Together
          </h2>
          <p className="text-xl text-neutral-600 mb-12">
            I'm always interested in hearing about new projects and opportunities.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <Mail className="w-8 h-8 text-blue-600 mx-auto mb-4" />
              <div className="text-sm text-neutral-600 mb-2">Email</div>
              <a
                href={`mailto:${portfolioData.personal.email}`}
                className="text-neutral-900 font-medium hover:text-blue-600"
              >
                {portfolioData.personal.email}
              </a>
            </Card>
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <Phone className="w-8 h-8 text-blue-600 mx-auto mb-4" />
              <div className="text-sm text-neutral-600 mb-2">Phone</div>
              <a
                href={`tel:${portfolioData.personal.phone}`}
                className="text-neutral-900 font-medium hover:text-blue-600"
              >
                {portfolioData.personal.phone}
              </a>
            </Card>
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <Linkedin className="w-8 h-8 text-blue-600 mx-auto mb-4" />
              <div className="text-sm text-neutral-600 mb-2">LinkedIn</div>
              <a
                href={`https://linkedin.com/in/${portfolioData.personal.linkedin}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-900 font-medium hover:text-blue-600 flex items-center justify-center gap-1"
              >
                Connect <ExternalLink className="w-3 h-3" />
              </a>
            </Card>
          </div>

          <Button
            onClick={() => window.location.href = `mailto:${portfolioData.personal.email}`}
            className="bg-blue-600 hover:bg-blue-700 text-white px-12 py-6 text-lg"
          >
            Send Me a Message
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 bg-neutral-900 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="text-2xl font-bold mb-4 md:mb-0">
              {portfolioData.personal.name}
            </div>
            <div className="text-neutral-400 text-sm">
              © 2025 {portfolioData.personal.name}. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;