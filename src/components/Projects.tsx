import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";

const Projects = () => {
  const projects = [
    {
      title: "Expense Tracker App",
      description: "A full-stack web application for personal expense management with data visualization and budgeting features. Built with React frontend and Spring Boot backend.",
      techStack: ["React", "Spring Boot", "MySQL", "Chart.js", "Bootstrap"],
      features: [
        "User authentication and authorization",
        "Real-time expense tracking and categorization",
        "Interactive charts and spending analytics",
        "Budget planning and alerts"
      ],
      githubUrl: "#",
      liveUrl: "#",
      category: "Full Stack"
    },
    {
      title: "AI Sentiment Analysis Tool",
      description: "Machine learning project that analyzes sentiment in text data using natural language processing techniques. Trained on large datasets for accurate emotion detection.",
      techStack: ["Python", "TensorFlow", "NLTK", "Pandas", "Flask"],
      features: [
        "Text preprocessing and feature extraction",
        "Multi-class sentiment classification",
        "Real-time analysis via web interface",
        "Model performance visualization"
      ],
      githubUrl: "#",
      liveUrl: "#",
      category: "AI/ML"
    },
    {
      title: "Gas Booking System",
      description: "Enterprise-level gas booking management system with admin panel, customer portal, and delivery tracking. Streamlines the entire booking process.",
      techStack: ["Spring Boot", "Thymeleaf", "MySQL", "Bootstrap", "JPA"],
      features: [
        "Multi-role user management",
        "Booking and delivery scheduling",
        "Payment processing integration",
        "Admin dashboard with analytics"
      ],
      githubUrl: "#",
      liveUrl: "#",
      category: "Enterprise"
    },
    {
      title: "Stock Price Predictor",
      description: "Machine learning model that predicts stock prices using historical data and technical indicators. Features data visualization and prediction accuracy metrics.",
      techStack: ["Python", "Scikit-learn", "Matplotlib", "Streamlit", "yfinance"],
      features: [
        "Historical data analysis",
        "Multiple ML algorithms comparison",
        "Interactive prediction dashboard",
        "Technical indicator calculations"
      ],
      githubUrl: "#",
      liveUrl: "#",
      category: "AI/ML"
    }
  ];

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "AI/ML": return "bg-primary/10 text-primary border-primary/20";
      case "Full Stack": return "bg-accent/10 text-accent border-accent/20";
      case "Enterprise": return "bg-success/10 text-success border-success/20";
      default: return "bg-primary/10 text-primary border-primary/20";
    }
  };

  return (
    <section id="projects" className="py-20 section-gradient">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient">Featured Projects</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A showcase of my technical skills through real-world applications and innovative solutions
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div 
              key={project.title}
              className="portfolio-card portfolio-card-hover animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Project Header */}
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                  <span className={`inline-flex items-center px-2 py-1 rounded-md text-xs font-medium border ${getCategoryColor(project.category)}`}>
                    {project.category}
                  </span>
                </div>
                <div className="flex gap-2">
                  <Button variant="ghost" size="icon" className="w-8 h-8">
                    <Github className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="w-8 h-8">
                    <ExternalLink className="w-4 h-4" />
                  </Button>
                </div>
              </div>
              
              {/* Project Description */}
              <p className="text-muted-foreground mb-4 leading-relaxed">
                {project.description}
              </p>
              
              {/* Key Features */}
              <div className="mb-4">
                <h4 className="font-medium mb-2">Key Features:</h4>
                <ul className="space-y-1">
                  {project.features.map((feature, idx) => (
                    <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
                      <span className="w-1 h-1 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              
              {/* Tech Stack */}
              <div>
                <h4 className="font-medium mb-3">Tech Stack:</h4>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span key={tech} className="tech-stack">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* View More Projects CTA */}
        <div className="text-center mt-12 animate-fade-in">
          <p className="text-muted-foreground mb-6">
            Want to see more of my work? Check out my GitHub for additional projects and contributions.
          </p>
          <Button className="btn-gradient">
            <Github className="w-4 h-4 mr-2" />
            View All Projects on GitHub
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Projects;