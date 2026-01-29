import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { portfolioData } from '../data/mock';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Separator } from '../components/ui/separator';
import { ArrowLeft, CheckCircle, Calendar, Users, Clock, Briefcase } from 'lucide-react';

const ProjectDetail = () => {
  const { slug } = useParams();
  const project = portfolioData.featuredProjects.find(p => p.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-neutral-900 mb-4">Project Not Found</h1>
          <Link to="/">
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
              <ArrowLeft className="mr-2 w-4 h-4" /> Back to Home
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <Link to="/" className="inline-flex items-center text-neutral-600 hover:text-neutral-900">
            <ArrowLeft className="mr-2 w-5 h-5" />
            <span className="font-medium">Back to Portfolio</span>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-12 px-6 bg-gradient-to-b from-neutral-50 to-white">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <Badge variant="secondary" className="text-sm">
              {project.category}
            </Badge>
            <span className="text-sm text-neutral-500">{project.year}</span>
          </div>
          <h1 className="text-6xl font-bold text-neutral-900 mb-4">
            {project.title}
          </h1>
          <p className="text-2xl text-neutral-600 mb-8">
            {project.subtitle}
          </p>
          <div className="flex flex-wrap gap-2 mb-12">
            {project.tags.map((tag, index) => (
              <Badge key={index} variant="outline">
                {tag}
              </Badge>
            ))}
          </div>
        </div>
      </section>

      {/* Hero Image */}
      <section className="px-6 pb-12">
        <div className="max-w-6xl mx-auto">
          <img
            src={project.heroImage}
            alt={project.title}
            className="w-full h-[500px] object-cover rounded-lg shadow-2xl"
          />
        </div>
      </section>

      {/* Project Overview */}
      <section className="py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <h2 className="text-4xl font-bold text-neutral-900 mb-6">
                Project Overview
              </h2>
              <div className="space-y-8">
                <div>
                  <h3 className="text-2xl font-bold text-neutral-900 mb-4">
                    The Challenge
                  </h3>
                  <p className="text-lg text-neutral-700 leading-relaxed">
                    {project.overview.challenge}
                  </p>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-neutral-900 mb-4">
                    The Solution
                  </h3>
                  <p className="text-lg text-neutral-700 leading-relaxed">
                    {project.overview.solution}
                  </p>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-neutral-900 mb-4">
                    Impact & Results
                  </h3>
                  <div className="space-y-3">
                    {project.overview.impact.map((item, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <CheckCircle className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
                        <span className="text-lg text-neutral-700">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <div>
              <Card className="p-6 sticky top-24">
                <h3 className="text-xl font-bold text-neutral-900 mb-6">
                  Project Details
                </h3>
                <div className="space-y-6">
                  <div className="flex items-start gap-3">
                    <Briefcase className="w-5 h-5 text-blue-600 mt-1" />
                    <div>
                      <div className="text-sm text-neutral-500 mb-1">Client</div>
                      <div className="font-medium text-neutral-900">{project.client}</div>
                    </div>
                  </div>
                  <Separator />
                  <div className="flex items-start gap-3">
                    <Users className="w-5 h-5 text-blue-600 mt-1" />
                    <div>
                      <div className="text-sm text-neutral-500 mb-1">My Role</div>
                      <div className="font-medium text-neutral-900">{project.role}</div>
                    </div>
                  </div>
                  <Separator />
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-blue-600 mt-1" />
                    <div>
                      <div className="text-sm text-neutral-500 mb-1">Duration</div>
                      <div className="font-medium text-neutral-900">{project.overview.duration}</div>
                    </div>
                  </div>
                  <Separator />
                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-blue-600 mt-1" />
                    <div>
                      <div className="text-sm text-neutral-500 mb-1">Year</div>
                      <div className="font-medium text-neutral-900">{project.year}</div>
                    </div>
                  </div>
                  <Separator />
                  <div className="flex items-start gap-3">
                    <Users className="w-5 h-5 text-blue-600 mt-1" />
                    <div>
                      <div className="text-sm text-neutral-500 mb-1">Team</div>
                      <div className="font-medium text-neutral-900 text-sm">{project.overview.team}</div>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Design Process - Research */}
      <section className="py-12 px-6 bg-neutral-50">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="text-6xl font-bold text-blue-600 mb-4">01</div>
              <h2 className="text-4xl font-bold text-neutral-900 mb-6">
                {project.process.research.title}
              </h2>
              <p className="text-lg text-neutral-700 leading-relaxed mb-6">
                {project.process.research.description}
              </p>
              <div className="space-y-3">
                {project.process.research.activities.map((activity, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
                    <span className="text-neutral-700">{activity}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <img
                src={project.process.research.image}
                alt="Research Phase"
                className="w-full h-96 object-cover rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Design Process - Ideation */}
      <section className="py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <img
                src={project.process.ideation.image}
                alt="Ideation Phase"
                className="w-full h-96 object-cover rounded-lg shadow-xl"
              />
            </div>
            <div className="order-1 lg:order-2">
              <div className="text-6xl font-bold text-blue-600 mb-4">02</div>
              <h2 className="text-4xl font-bold text-neutral-900 mb-6">
                {project.process.ideation.title}
              </h2>
              <p className="text-lg text-neutral-700 leading-relaxed mb-6">
                {project.process.ideation.description}
              </p>
              <div className="space-y-3">
                {project.process.ideation.activities.map((activity, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
                    <span className="text-neutral-700">{activity}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Design Process - Wireframing */}
      <section className="py-12 px-6 bg-neutral-50">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="text-6xl font-bold text-blue-600 mb-4">03</div>
              <h2 className="text-4xl font-bold text-neutral-900 mb-6">
                {project.process.wireframing.title}
              </h2>
              <p className="text-lg text-neutral-700 leading-relaxed mb-6">
                {project.process.wireframing.description}
              </p>
              <div className="space-y-3">
                {project.process.wireframing.activities.map((activity, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
                    <span className="text-neutral-700">{activity}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <img
                src={project.process.wireframing.image}
                alt="Wireframing Phase"
                className="w-full h-96 object-cover rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Design Process - Final Design */}
      <section className="py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <img
                src={project.process.design.image}
                alt="Design Phase"
                className="w-full h-96 object-cover rounded-lg shadow-xl"
              />
            </div>
            <div className="order-1 lg:order-2">
              <div className="text-6xl font-bold text-blue-600 mb-4">04</div>
              <h2 className="text-4xl font-bold text-neutral-900 mb-6">
                {project.process.design.title}
              </h2>
              <p className="text-lg text-neutral-700 leading-relaxed mb-6">
                {project.process.design.description}
              </p>
              <div className="space-y-3">
                {project.process.design.activities.map((activity, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
                    <span className="text-neutral-700">{activity}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Next Project Navigation */}
      <section className="py-20 px-6 bg-neutral-900 text-white">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Interested in More Case Studies?</h2>
          <p className="text-xl text-neutral-300 mb-8">
            Explore other projects to see how I solve complex design challenges
          </p>
          <Link to="/#projects">
            <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg">
              View All Projects
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 bg-neutral-900 text-white border-t border-neutral-800">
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

export default ProjectDetail;