import { GraduationCap, Target, Trophy } from 'lucide-react';

const About = () => {
  return (
    <div className="section-padding bg-background">
      <div className="container-width">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">About Me</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Dedicated software developer with a passion for innovation and continuous learning
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Profile Section */}
          <div className="animate-fade-in-left">
            <div className="card-elegant p-8">
              <div className="w-32 h-32 rounded-full bg-gradient-primary mx-auto mb-6 flex items-center justify-center text-white text-4xl font-bold">
                DK
              </div>
              <h2 className="text-2xl font-bold text-center mb-4">Devanand K</h2>
              <p className="text-center text-muted-foreground mb-6">Software Developer</p>
              
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="font-medium">Email:</span>
                  <span className="text-muted-foreground">devjosephking@gmail.com</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Phone:</span>
                  <span className="text-muted-foreground">+91 9952636694</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Location:</span>
                  <span className="text-muted-foreground">Coimbatore, India</span>
                </div>
              </div>
            </div>
          </div>

          {/* About Content */}
          <div className="animate-fade-in-right">
            <h2 className="text-3xl font-bold mb-6">Hello! I'm Devanand</h2>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              I am a passionate software developer with experience in full-stack development, 
              machine learning, and data analysis. I enjoy solving complex problems and creating 
              innovative solutions that make a difference.
            </p>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              My journey in technology has been driven by curiosity and a desire to learn. 
              I specialize in Python, JavaScript, React, and various other modern technologies. 
              I'm always excited to take on new challenges and contribute to meaningful projects.
            </p>

            {/* Key Points */}
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Target className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Problem Solver</h3>
                  <p className="text-sm text-muted-foreground">Analytical approach to complex challenges</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <GraduationCap className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Continuous Learner</h3>
                  <p className="text-sm text-muted-foreground">Always exploring new technologies</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Trophy className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Quality Focused</h3>
                  <p className="text-sm text-muted-foreground">Committed to delivering excellence</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;