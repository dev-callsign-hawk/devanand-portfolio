import { Calendar, MapPin, Download, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Resume = () => {
  const downloadResume = () => {
    import('@/utils/pdfGenerator').then(({ generateResumePDF }) => {
      generateResumePDF();
    });
  };

  const education = [
    {
      institution: "Amrita Vishwa Vidyapeetham University, Coimbatore",
      degree: "Master's in Computer Science (DATA SCIENCE)",
      period: "July 2022 - Present",
      gpa: "Current CGPA: 8.5"
    },
    {
      institution: "Karunya Institute of Technology and Sciences, Coimbatore",
      degree: "Bachelor's in Engineering (AEROSPACE Engineering)",
      period: "2017 - 2021",
      gpa: "Overall CGPA: 8.37"
    }
  ];

  const workExperience = [
    {
      company: "Airports Authority of India, Civil Aeronautics",
      position: "Summer Intern",
      period: "May - June 2022",
      description: "Worked on traffic management systems and learned about traffic control operations, surveillance systems, communication protocols, and safety procedures."
    },
    {
      company: "Nxtwave",
      position: "Software development faculty Trainee",
      period: "May - current 2024",
      description: "Currently working as a software development trainee at Nxtwave Hyderabad."
    }
  ];

  const projects = [
    {
      title: "Stock price prediction using machine learning",
      description: "The project involves FDA and analyzes historical stock market data, identifying patterns and data flow. Features a web application analyzing 6,200 company stocks using machine learning.",
      technologies: "Python, Machine Learning, Statistical Analysis"
    },
    {
      title: "Brand claim market intelligence",
      description: "The project aims to develop a model that correctly identifies the type of food using Computer Vision based on food photo. Users would match and search for similar foods using AI-powered search.",
      technologies: "Computer Vision, AI, Machine Learning"
    },
    {
      title: "Optical detection and comparison using Regression",
      description: "The project aims to develop a regression model for optical detection and characterization of defects under aircraft wings in order to measure the presence of hidden and unseen defects.",
      technologies: "Regression Analysis, Computer Vision, Data Analysis"
    },
    {
      title: "Aircraft detection and surveillance using Attention based mechanism",
      description: "This project aims to use attention-based mechanism to detect aircraft in surveillance footage, improving accuracy and efficiency in aircraft detection systems.",
      technologies: "Deep Learning, Attention Mechanisms, Computer Vision"
    }
  ];

  const certifications = [
    "Introduction to Artificial Intelligence (IBM ↗)",
    "Drone Piloting and Design (Indian Institute of Drones) ↗"
  ];

  return (
    <div className="section-padding bg-background">
      <div className="container-width">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">Resume</h1>
          <p className="text-xl text-muted-foreground mb-8">
            My professional journey and qualifications
          </p>
          <Button onClick={downloadResume} className="btn-primary">
            <Download className="w-4 h-4 mr-2" />
            Download PDF Resume
          </Button>
        </div>

        {/* Resume Content */}
        <div className="max-w-4xl mx-auto space-y-16">
          {/* Career Objective */}
          <section className="animate-fade-in-up">
            <h2 className="text-3xl font-bold mb-6 flex items-center">
              <div className="w-8 h-8 bg-primary rounded mr-3"></div>
              Career Objective
            </h2>
            <div className="card-elegant p-6">
              <p className="text-muted-foreground leading-relaxed">
                I seek to contribute to an organization that offers opportunities for skill enhancement and knowledge 
                sharing, allowing me to grow as a competent engineering professional.
              </p>
            </div>
          </section>

          {/* Education */}
          <section className="animate-fade-in-up">
            <h2 className="text-3xl font-bold mb-6 flex items-center">
              <div className="w-8 h-8 bg-primary rounded mr-3"></div>
              Education
            </h2>
            <div className="space-y-6">
              {education.map((edu, index) => (
                <div key={index} className="card-elegant p-6">
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-3">
                    <h3 className="text-xl font-semibold">{edu.institution}</h3>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4 mr-1" />
                      {edu.period}
                    </div>
                  </div>
                  <p className="text-primary font-medium mb-2">{edu.degree}</p>
                  {edu.gpa && <p className="text-muted-foreground">{edu.gpa}</p>}
                </div>
              ))}
            </div>
          </section>

          {/* Work Experience */}
          <section className="animate-fade-in-up">
            <h2 className="text-3xl font-bold mb-6 flex items-center">
              <div className="w-8 h-8 bg-primary rounded mr-3"></div>
              Work Experience
            </h2>
            <div className="space-y-6">
              {workExperience.map((work, index) => (
                <div key={index} className="card-elegant p-6">
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-3">
                    <h3 className="text-xl font-semibold">{work.company}</h3>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4 mr-1" />
                      {work.period}
                    </div>
                  </div>
                  <p className="text-primary font-medium mb-3">{work.position}</p>
                  <p className="text-muted-foreground leading-relaxed">{work.description}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Projects */}
          <section className="animate-fade-in-up">
            <h2 className="text-3xl font-bold mb-6 flex items-center">
              <div className="w-8 h-8 bg-primary rounded mr-3"></div>
              Academic Projects
            </h2>
            <div className="space-y-6">
              {projects.map((project, index) => (
                <div key={index} className="card-elegant p-6">
                  <h3 className="text-xl font-semibold mb-3">{project.title}</h3>
                  <p className="text-muted-foreground mb-3 leading-relaxed">{project.description}</p>
                  <div className="inline-block bg-primary/10 text-primary px-3 py-1 rounded-full text-sm">
                    {project.technologies}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Technical Strengths */}
          <section className="animate-fade-in-up">
            <h2 className="text-3xl font-bold mb-6 flex items-center">
              <div className="w-8 h-8 bg-primary rounded mr-3"></div>
              Technical Strengths
            </h2>
            <div className="card-elegant p-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold mb-2">Programming & Skills:</h4>
                  <p className="text-muted-foreground">Python, SQL, Machine learning, Data science, Deep learning, MATLAB</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Software & Tools:</h4>
                  <p className="text-muted-foreground">Problem-solving and debugging using popular AI troubleshooting tools, Analytical thinking</p>
                </div>
              </div>
            </div>
          </section>

          {/* Certifications */}
          <section className="animate-fade-in-up">
            <h2 className="text-3xl font-bold mb-6 flex items-center">
              <div className="w-8 h-8 bg-primary rounded mr-3"></div>
              Certifications
            </h2>
            <div className="card-elegant p-6">
              <ul className="space-y-3">
                {certifications.map((cert, index) => (
                  <li key={index} className="flex items-center text-muted-foreground">
                    <ExternalLink className="w-4 h-4 mr-3 text-primary" />
                    {cert}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Resume;