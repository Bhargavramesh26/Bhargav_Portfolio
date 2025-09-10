import { Building2, Calendar, MapPin, Users, Award, ArrowRight } from "lucide-react";

const Internships = () => {
  const internships = [
    {
      company: "Defence Research and Development Organisation (DRDO)",
      role: "Summer Research Intern",
      duration: "June 2024 - August 2024",
      location: "Bangalore, India",
      type: "Research",
      description: "Worked on machine learning applications for defense systems and contributed to research projects in computer vision and pattern recognition.",
      responsibilities: [
        "Developed ML models for object detection in surveillance systems",
        "Implemented image processing algorithms for pattern recognition",
        "Collaborated with senior researchers on defense technology projects",
        "Documented research findings and presented to technical review board"
      ],
      achievements: [
        "Improved object detection accuracy by 15%",
        "Published internal research paper on ML applications",
        "Received commendation for innovative approach"
      ],
      skills: ["Python", "Computer Vision", "TensorFlow", "OpenCV", "Research Methodology"],
      color: "primary"
    },
    {
      company: "Oracle India",
      role: "Software Development Intern",
      duration: "December 2023 - February 2024",
      location: "Hyderabad, India",
      type: "Development",
      description: "Gained hands-on experience in enterprise software development, working on cloud-based applications and database management systems.",
      responsibilities: [
        "Developed REST APIs using Spring Boot framework",
        "Worked on Oracle Cloud Infrastructure (OCI) services",
        "Participated in agile development processes and sprint planning",
        "Collaborated with cross-functional teams on product features"
      ],
      achievements: [
        "Successfully delivered 3 major API endpoints",
        "Reduced database query time by 25%",
        "Received positive feedback from team lead"
      ],
      skills: ["Java", "Spring Boot", "Oracle Database", "REST APIs", "Microservices"],
      color: "accent"
    },
    {
      company: "TechStart Solutions",
      role: "Full Stack Development Intern",
      duration: "June 2023 - August 2023",
      location: "Remote",
      type: "Development",
      description: "Contributed to web application development for startup clients, gaining experience in modern web technologies and agile methodologies.",
      responsibilities: [
        "Built responsive web applications using React and Node.js",
        "Integrated third-party APIs and payment gateways",
        "Participated in code reviews and technical discussions",
        "Assisted in deployment and DevOps processes"
      ],
      achievements: [
        "Delivered 2 complete web applications",
        "Mentored junior interns on React best practices",
        "Contributed to open-source company projects"
      ],
      skills: ["React", "Node.js", "MongoDB", "Express.js", "AWS"],
      color: "success"
    }
  ];

  const getColorClasses = (color: string) => {
    switch (color) {
      case "primary": return { bg: "bg-primary/10", text: "text-primary", border: "border-primary/20" };
      case "accent": return { bg: "bg-accent/10", text: "text-accent", border: "border-accent/20" };
      case "success": return { bg: "bg-success/10", text: "text-success", border: "border-success/20" };
      default: return { bg: "bg-primary/10", text: "text-primary", border: "border-primary/20" };
    }
  };

  return (
    <section id="internships" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient">Professional Experience</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Hands-on industry experience through internships at leading organizations and research institutions
          </p>
        </div>
        
        <div className="space-y-8">
          {internships.map((internship, index) => {
            const colors = getColorClasses(internship.color);
            return (
              <div 
                key={internship.company}
                className="portfolio-card portfolio-card-hover animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="grid lg:grid-cols-3 gap-8">
                  {/* Company Info */}
                  <div className="lg:col-span-1">
                    <div className="flex items-start gap-4 mb-4">
                      <div className={`w-12 h-12 ${colors.bg} rounded-lg flex items-center justify-center flex-shrink-0`}>
                        <Building2 className={`w-6 h-6 ${colors.text}`} />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold mb-1">{internship.company}</h3>
                        <p className={`font-medium ${colors.text} mb-2`}>{internship.role}</p>
                        <div className="space-y-1 text-sm text-muted-foreground">
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4" />
                            {internship.duration}
                          </div>
                          <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4" />
                            {internship.location}
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${colors.bg} ${colors.text} ${colors.border}`}>
                      {internship.type}
                    </div>
                  </div>
                  
                  {/* Experience Details */}
                  <div className="lg:col-span-2 space-y-6">
                    {/* Description */}
                    <p className="text-muted-foreground leading-relaxed">
                      {internship.description}
                    </p>
                    
                    <div className="grid md:grid-cols-2 gap-6">
                      {/* Responsibilities */}
                      <div>
                        <h4 className="font-semibold mb-3 flex items-center gap-2">
                          <Users className="w-4 h-4 text-primary" />
                          Key Responsibilities
                        </h4>
                        <ul className="space-y-2">
                          {internship.responsibilities.map((responsibility, idx) => (
                            <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
                              <ArrowRight className="w-3 h-3 mt-1 text-primary flex-shrink-0" />
                              {responsibility}
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      {/* Achievements */}
                      <div>
                        <h4 className="font-semibold mb-3 flex items-center gap-2">
                          <Award className="w-4 h-4 text-accent" />
                          Key Achievements
                        </h4>
                        <ul className="space-y-2">
                          {internship.achievements.map((achievement, idx) => (
                            <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
                              <ArrowRight className="w-3 h-3 mt-1 text-accent flex-shrink-0" />
                              {achievement}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    
                    {/* Skills */}
                    <div>
                      <h4 className="font-semibold mb-3">Technologies & Skills</h4>
                      <div className="flex flex-wrap gap-2">
                        {internship.skills.map((skill) => (
                          <span key={skill} className="tech-stack">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        
        {/* Experience Summary */}
        <div className="mt-16 grid md:grid-cols-4 gap-6 animate-fade-in">
          <div className="text-center portfolio-card">
            <div className="text-3xl font-bold text-primary mb-2">3</div>
            <div className="text-sm text-muted-foreground">Internships Completed</div>
          </div>
          <div className="text-center portfolio-card">
            <div className="text-3xl font-bold text-accent mb-2">8</div>
            <div className="text-sm text-muted-foreground">Months of Experience</div>
          </div>
          <div className="text-center portfolio-card">
            <div className="text-3xl font-bold text-success mb-2">15+</div>
            <div className="text-sm text-muted-foreground">Projects Delivered</div>
          </div>
          <div className="text-center portfolio-card">
            <div className="text-3xl font-bold text-warning mb-2">100%</div>
            <div className="text-sm text-muted-foreground">Positive Feedback</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Internships;