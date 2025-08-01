import { ExternalLink, Github } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Projects = () => {
  const projects = [
    {
      title: "News Digest",
      description: "A comprehensive news aggregation platform that curates and presents the latest news from various sources with authentication and personalized feeds.",
      technologies: ["React", "Node.js", "Authentication", "API Integration"],
      github: "https://github.com/dev-callsign-hawk/news_digest",
      live: "https://news-digest-git-main-dev-callsign-hawks-projects.vercel.app/auth",
      color: "from-blue-500 to-cyan-500"
    },
    {
      title: "DIET-wise",
      description: "An intelligent diet management application that helps users track their nutrition, plan meals, and maintain healthy eating habits with personalized recommendations.",
      technologies: ["React", "AI/ML", "Nutrition API", "Data Visualization"],
      github: "https://github.com/dev-callsign-hawk/diet-wise",
      live: "https://diet-wise-dev-callsign-hawks-projects.vercel.app/",
      color: "from-green-500 to-emerald-500"
    },
    {
      title: "Pack Wise Pal",
      description: "A smart packing assistant application that helps users organize and optimize their packing for different types of trips with intelligent suggestions.",
      technologies: ["React", "TypeScript", "Local Storage", "PWA"],
      github: "https://github.com/dev-callsign-hawk/pack-wise-pal",
      live: "https://pack-wise-pal.vercel.app/",
      color: "from-purple-500 to-pink-500"
    },
    {
      title: "Stock Analysis",
      description: "A comprehensive stock market analysis tool that provides real-time data, technical indicators, and portfolio tracking to help users make informed investment decisions.",
      technologies: ["Python", "Data Analysis", "Financial APIs", "Visualization"],
      github: "https://github.com/dev-callsign-hawk/stock-analysis",
      live: "#",
      color: "from-orange-500 to-red-500"
    }
  ];

  return (
    <div className="section-padding bg-background">
      <div className="container-width">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">My Projects</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A showcase of my recent work and personal projects that demonstrate my skills and passion for development
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="group relative overflow-hidden rounded-2xl bg-white shadow-elegant hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              {/* Gradient Header */}
              <div className={`h-48 bg-gradient-to-br ${project.color} relative overflow-hidden`}>
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <h3 className="text-white text-2xl font-bold text-center px-4">
                    {project.title}
                  </h3>
                </div>
                {/* Animated Background Pattern */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16 group-hover:scale-110 transition-transform duration-500"></div>
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-12 -translate-x-12 group-hover:scale-110 transition-transform duration-500"></div>
              </div>

              {/* Content */}
              <div className="p-6">
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-3">
                  <Button
                    asChild
                    className="flex-1 btn-primary group"
                  >
                    <a href={project.live} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="w-4 h-4 mr-2 transition-transform group-hover:scale-110" />
                      Live Demo
                    </a>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    className="flex-1 group"
                  >
                    <a href={project.github} target="_blank" rel="noopener noreferrer">
                      <Github className="w-4 h-4 mr-2 transition-transform group-hover:scale-110" />
                      Code
                    </a>
                  </Button>
                </div>
              </div>

              {/* Hover Effect Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16 animate-fade-in-up">
          <div className="card-elegant p-8 max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold mb-4">Interested in collaborating?</h2>
            <p className="text-muted-foreground mb-6">
              I'm always open to discussing new opportunities and exciting projects.
            </p>
            <Button asChild className="btn-primary">
              <a href="/contact">Get In Touch</a>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Projects;