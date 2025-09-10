import { Award, BookOpen, Users, TrendingUp } from "lucide-react";

const MinorCourse = () => {
  const courseHighlights = [
    {
      icon: BookOpen,
      title: "Comprehensive Curriculum",
      description: "Deep dive into ML algorithms, neural networks, and AI fundamentals"
    },
    {
      icon: Users,
      title: "Industry Collaboration",
      description: "Direct guidance from IIT Guwahati faculty and industry experts"
    },
    {
      icon: TrendingUp,
      title: "Practical Projects",
      description: "Hands-on experience with real-world AI/ML applications"
    },
    {
      icon: Award,
      title: "Elite Recognition",
      description: "Certificate from premier technical institution"
    }
  ];

  const coursework = [
    "Machine Learning Fundamentals",
    "Deep Learning & Neural Networks",
    "Natural Language Processing",
    "Computer Vision",
    "Data Mining & Analytics",
    "Statistical Learning Theory",
    "AI Ethics & Responsible AI",
    "Reinforcement Learning"
  ];

  return (
    <section id="minor-course" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient">
            Minor in Artificial Intelligence & Machine Learning
          </h2>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto">
            Specialized certification from <span className="text-primary font-semibold">IIT Guwahati</span> 
            in collaboration with <span className="text-accent font-semibold">Masai School</span> and 
            <span className="text-success font-semibold"> Daksh Gurukul</span>
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: Course Overview */}
          <div className="animate-slide-up">
            {/* Institution Cards */}
            <div className="grid md:grid-cols-3 gap-4 mb-8">
              <div className="portfolio-card text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Award className="w-6 h-6 text-primary" />
                </div>
                <h4 className="font-semibold text-sm text-primary">IIT Guwahati</h4>
                <p className="text-xs text-muted-foreground">Academic Excellence</p>
              </div>
              <div className="portfolio-card text-center">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Users className="w-6 h-6 text-accent" />
                </div>
                <h4 className="font-semibold text-sm text-accent">Masai School</h4>
                <p className="text-xs text-muted-foreground">Industry Focus</p>
              </div>
              <div className="portfolio-card text-center">
                <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <TrendingUp className="w-6 h-6 text-success" />
                </div>
                <h4 className="font-semibold text-sm text-success">Daksh Gurukul</h4>
                <p className="text-xs text-muted-foreground">Practical Skills</p>
              </div>
            </div>
            
            {/* Course Description */}
            <div className="portfolio-card portfolio-card-hover mb-8">
              <h3 className="text-2xl font-semibold mb-4">Program Overview</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                This intensive minor program combines theoretical knowledge from IIT Guwahati's world-class 
                curriculum with practical industry applications through Masai School's expertise and 
                Daksh Gurukul's hands-on approach.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                The program focuses on building strong foundations in AI/ML concepts while developing 
                practical skills through project-based learning and real-world case studies.
              </p>
              
              {/* Program Stats */}
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-primary/5 rounded-lg">
                  <p className="text-2xl font-bold text-primary">200+</p>
                  <p className="text-sm text-muted-foreground">Study Hours</p>
                </div>
                <div className="text-center p-4 bg-accent/5 rounded-lg">
                  <p className="text-2xl font-bold text-accent">15+</p>
                  <p className="text-sm text-muted-foreground">Projects</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Right: Coursework & Highlights */}
          <div className="animate-slide-up">
            {/* Course Highlights */}
            <div className="space-y-6 mb-8">
              {courseHighlights.map((highlight, index) => (
                <div key={highlight.title} className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <highlight.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">{highlight.title}</h4>
                    <p className="text-sm text-muted-foreground">{highlight.description}</p>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Coursework */}
            <div className="portfolio-card portfolio-card-hover">
              <h3 className="text-xl font-semibold mb-4">Key Coursework</h3>
              <div className="grid grid-cols-2 gap-3">
                {coursework.map((course) => (
                  <div key={course} className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0"></div>
                    <span className="text-sm text-muted-foreground">{course}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        
        {/* Notable Achievement */}
        <div className="mt-16 text-center animate-fade-in">
          <div className="portfolio-card portfolio-card-hover max-w-4xl mx-auto">
            <div className="flex items-center justify-center gap-4 mb-4">
              <Award className="w-8 h-8 text-primary" />
              <h3 className="text-2xl font-semibold">Notable Achievement</h3>
            </div>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Successfully completed capstone project on <span className="text-primary font-semibold">
              "Predictive Analytics for E-commerce Recommendation Systems"</span> with 95% accuracy, 
              earning recognition from faculty mentors and industry reviewers.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MinorCourse;