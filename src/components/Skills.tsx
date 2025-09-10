import { Code, Database, Wrench, Brain } from "lucide-react";

const Skills = () => {
  const skillCategories = [
    {
      title: "Programming Languages",
      icon: Code,
      skills: ["Python", "Java", "JavaScript", "C++", "SQL", "HTML/CSS"],
      color: "primary"
    },
    {
      title: "Web Development",
      icon: Code,
      skills: ["React", "Spring Boot", "Node.js", "Express.js", "REST APIs", "Bootstrap"],
      color: "accent"
    },
    {
      title: "Databases",
      icon: Database,
      skills: ["MySQL", "MongoDB", "PostgreSQL", "Firebase"],
      color: "success"
    },
    {
      title: "Tools & Technologies",
      icon: Wrench,
      skills: ["Git", "Docker", "VS Code", "IntelliJ IDEA", "Postman", "Linux"],
      color: "warning"
    },
    {
      title: "AI/ML & Data Science",
      icon: Brain,
      skills: ["Pandas", "NumPy", "Matplotlib", "Scikit-learn", "TensorFlow", "Jupyter"],
      color: "primary"
    }
  ];

  const getColorClasses = (color: string) => {
    switch (color) {
      case "primary": return "bg-primary/10 text-primary border-primary/20";
      case "accent": return "bg-accent/10 text-accent border-accent/20";
      case "success": return "bg-success/10 text-success border-success/20";
      case "warning": return "bg-warning/10 text-warning border-warning/20";
      default: return "bg-primary/10 text-primary border-primary/20";
    }
  };

  const getIconColorClasses = (color: string) => {
    switch (color) {
      case "primary": return "bg-primary/10 text-primary";
      case "accent": return "bg-accent/10 text-accent";
      case "success": return "bg-success/10 text-success";
      case "warning": return "bg-warning/10 text-warning";
      default: return "bg-primary/10 text-primary";
    }
  };

  return (
    <section id="skills" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient">Skills & Technologies</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A comprehensive toolkit for building intelligent solutions and robust applications
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <div 
              key={category.title}
              className="portfolio-card portfolio-card-hover animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${getIconColorClasses(category.color)}`}>
                  <category.icon className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-semibold">{category.title}</h3>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span 
                    key={skill}
                    className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border transition-colors hover:scale-105 ${getColorClasses(category.color)}`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
        
        {/* Additional Skills Section */}
        <div className="mt-16 text-center animate-fade-in">
          <h3 className="text-2xl font-semibold mb-8">Core Competencies</h3>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="portfolio-card">
              <h4 className="text-lg font-semibold mb-3 text-primary">Problem Solving</h4>
              <p className="text-muted-foreground text-sm">
                Strong analytical thinking and algorithmic problem-solving skills
              </p>
            </div>
            <div className="portfolio-card">
              <h4 className="text-lg font-semibold mb-3 text-accent">Team Collaboration</h4>
              <p className="text-muted-foreground text-sm">
                Experience working in agile teams and collaborative development
              </p>
            </div>
            <div className="portfolio-card">
              <h4 className="text-lg font-semibold mb-3 text-success">Continuous Learning</h4>
              <p className="text-muted-foreground text-sm">
                Passionate about staying updated with latest technologies and trends
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;