import { GraduationCap, Target, Heart } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-20 section-gradient">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient">About Me</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A passionate Computer Science Engineering student with a deep fascination for artificial intelligence 
            and its potential to solve real-world problems.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="animate-slide-up">
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              I'm currently pursuing my B.Tech in Computer Science and Engineering with a specialization 
              in AI/ML. My journey in technology began with curiosity about how machines can learn and 
              make decisions, which led me to dive deep into the world of artificial intelligence.
            </p>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Beyond academics, I enjoy building full-stack web applications, exploring new technologies, 
              and contributing to open-source projects. I believe in the power of technology to create 
              positive change and am always eager to learn and grow.
            </p>
            
            {/* Personal Interests */}
            <div className="flex flex-wrap gap-3">
              <span className="skill-badge">Machine Learning</span>
              <span className="skill-badge">Web Development</span>
              <span className="skill-badge">Open Source</span>
              <span className="skill-badge">Problem Solving</span>
              <span className="skill-badge">Innovation</span>
            </div>
          </div>
          
          {/* Right Content - Education & Goals */}
          <div className="space-y-8 animate-slide-up">
            <div className="portfolio-card portfolio-card-hover">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <GraduationCap className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Education</h3>
                  <p className="text-muted-foreground mb-2">
                    B.Tech in Computer Science & Engineering
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Specialization: Artificial Intelligence & Machine Learning
                  </p>
                  <p className="text-sm text-muted-foreground">Expected Graduation: 2025</p>
                </div>
              </div>
            </div>
            
            <div className="portfolio-card portfolio-card-hover">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                  <Target className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Career Goals</h3>
                  <p className="text-muted-foreground">
                    To become an AI/ML Engineer working on cutting-edge technologies 
                    that can make a meaningful impact on society and business.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="portfolio-card portfolio-card-hover">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center">
                  <Heart className="w-6 h-6 text-success" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Interests</h3>
                  <p className="text-muted-foreground">
                    Deep Learning, Natural Language Processing, Computer Vision, 
                    Full-Stack Development, and Emerging Technologies.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;