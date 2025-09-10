import { Award, Calendar, ExternalLink, Shield, Cloud, Brain } from "lucide-react";
import { Button } from "@/components/ui/button";

const Certifications = () => {
  const certifications = [
    {
      title: "Microsoft Applied Skills: Build AI Apps with Azure OpenAI",
      issuer: "Microsoft",
      date: "2024",
      credentialId: "MS-AI-2024-001",
      icon: Cloud,
      skills: ["Azure OpenAI", "AI Integration", "Prompt Engineering", "API Development"],
      verified: true,
      color: "primary"
    },
    {
      title: "Machine Learning Specialization",
      issuer: "Coursera (Stanford University)",
      date: "2024",
      credentialId: "CRS-ML-2024-002",
      icon: Brain,
      skills: ["Supervised Learning", "Unsupervised Learning", "Deep Learning", "TensorFlow"],
      verified: true,
      color: "accent"
    },
    {
      title: "AWS Certified Cloud Practitioner",
      issuer: "Amazon Web Services",
      date: "2024",
      credentialId: "AWS-CCP-2024-003",
      icon: Cloud,
      skills: ["Cloud Computing", "AWS Services", "Security", "Architecture"],
      verified: true,
      color: "warning"
    },
    {
      title: "Deep Learning Specialization",
      issuer: "Coursera (deeplearning.ai)",
      date: "2023",
      credentialId: "DL-SPEC-2023-004",
      icon: Brain,
      skills: ["Neural Networks", "CNN", "RNN", "NLP", "Computer Vision"],
      verified: true,
      color: "success"
    },
    {
      title: "Google Data Analytics Professional Certificate",
      issuer: "Coursera (Google)",
      date: "2023",
      credentialId: "GDA-2023-005",
      icon: Award,
      skills: ["Data Analysis", "SQL", "Tableau", "R Programming", "Statistics"],
      verified: true,
      color: "primary"
    },
    {
      title: "Full Stack Web Development",
      issuer: "edX (Harvard University)",
      date: "2023",
      credentialId: "HV-FS-2023-006",
      icon: Award,
      skills: ["React", "Node.js", "MongoDB", "Express.js", "Authentication"],
      verified: true,
      color: "accent"
    }
  ];

  const getColorClasses = (color: string) => {
    switch (color) {
      case "primary": return { bg: "bg-primary/10", text: "text-primary", border: "border-primary/20" };
      case "accent": return { bg: "bg-accent/10", text: "text-accent", border: "border-accent/20" };
      case "success": return { bg: "bg-success/10", text: "text-success", border: "border-success/20" };
      case "warning": return { bg: "bg-warning/10", text: "text-warning", border: "border-warning/20" };
      default: return { bg: "bg-primary/10", text: "text-primary", border: "border-primary/20" };
    }
  };

  return (
    <section id="certifications" className="py-20 section-gradient">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient">Certifications</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Professional certifications and specializations from leading technology companies and universities
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, index) => {
            const colors = getColorClasses(cert.color);
            return (
              <div 
                key={cert.credentialId}
                className="portfolio-card portfolio-card-hover animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Certification Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 ${colors.bg} rounded-lg flex items-center justify-center`}>
                    <cert.icon className={`w-6 h-6 ${colors.text}`} />
                  </div>
                  <div className="flex items-center gap-2">
                    {cert.verified && (
                      <div className="relative group">
                        <Shield className="w-4 h-4 text-success" />
                        <span className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-foreground text-background text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                          Verified Credential
                        </span>
                      </div>
                    )}
                    <Button variant="ghost" size="icon" className="w-6 h-6">
                      <ExternalLink className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
                
                {/* Certification Details */}
                <h3 className="font-semibold mb-2 text-sm leading-tight">{cert.title}</h3>
                <p className={`text-sm font-medium ${colors.text} mb-2`}>{cert.issuer}</p>
                
                {/* Date and Credential */}
                <div className="flex items-center gap-4 mb-4 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {cert.date}
                  </div>
                  <div className="flex items-center gap-1">
                    <Award className="w-3 h-3" />
                    {cert.credentialId}
                  </div>
                </div>
                
                {/* Skills */}
                <div>
                  <h4 className="text-xs font-medium mb-2 text-muted-foreground uppercase tracking-wide">
                    Skills Gained
                  </h4>
                  <div className="flex flex-wrap gap-1">
                    {cert.skills.map((skill) => (
                      <span 
                        key={skill}
                        className={`inline-flex items-center px-2 py-1 rounded-md text-xs border ${colors.bg} ${colors.text} ${colors.border}`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        
        {/* Certification Stats */}
        <div className="mt-16 grid md:grid-cols-4 gap-6 animate-fade-in">
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">6</div>
            <div className="text-sm text-muted-foreground">Professional Certifications</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-accent mb-2">4</div>
            <div className="text-sm text-muted-foreground">Specializations</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-success mb-2">100%</div>
            <div className="text-sm text-muted-foreground">Verification Rate</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-warning mb-2">500+</div>
            <div className="text-sm text-muted-foreground">Study Hours</div>
          </div>
        </div>
        
        {/* CTA for More Certifications */}
        <div className="text-center mt-12 animate-fade-in">
          <p className="text-muted-foreground mb-4">
            Continuously expanding my knowledge through additional certifications and courses
          </p>
          <Button variant="outline" className="bg-background/80 backdrop-blur-sm">
            View All Credentials
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Certifications;