import { Download, FileText, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";

const Resume = () => {
  const handleDownload = () => {
    // In a real application, you would have an actual PDF file
    const link = document.createElement('a');
    link.href = '#'; // Replace with actual resume PDF path
    link.download = 'Kancharla_Bhargav_Ramesh_Resume.pdf';
    link.click();
  };

  const handlePreview = () => {
    // In a real application, you would open the PDF in a new tab
    window.open('#', '_blank'); // Replace with actual resume PDF path
  };

  const resumeHighlights = [
    "Computer Science Engineering Student specializing in AI/ML",
    "3+ internships at DRDO, Oracle, and TechStart Solutions",
    "6 professional certifications from Microsoft, Google, AWS",
    "Minor in AI/ML from IIT Guwahati collaboration program",
    "Full-stack development experience with modern technologies",
    "Strong foundation in machine learning and data science"
  ];

  return (
    <section className="py-12 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="portfolio-card portfolio-card-hover animate-fade-in">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              {/* Left: Resume Info */}
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <FileText className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold">My Resume</h3>
                    <p className="text-muted-foreground">Updated December 2024</p>
                  </div>
                </div>
                
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Download my complete resume to learn more about my educational background, 
                  technical skills, project experiences, and professional achievements.
                </p>
                
                {/* Resume Highlights */}
                <div className="mb-6">
                  <h4 className="font-semibold mb-3">What's Inside:</h4>
                  <ul className="space-y-2">
                    {resumeHighlights.map((highlight, index) => (
                      <li key={index} className="text-sm text-muted-foreground flex items-start gap-2">
                        <span className="w-1 h-1 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
                
                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button onClick={handleDownload} className="btn-gradient flex-1 sm:flex-none">
                    <Download className="w-4 h-4 mr-2" />
                    Download PDF
                  </Button>
                  <Button onClick={handlePreview} variant="outline" className="flex-1 sm:flex-none">
                    <Eye className="w-4 h-4 mr-2" />
                    Preview Online
                  </Button>
                </div>
              </div>
              
              {/* Right: Resume Preview/Visual */}
              <div className="relative">
                <div className="bg-background border border-border rounded-lg p-6 shadow-lg transform rotate-2 hover:rotate-0 transition-transform duration-300">
                  <div className="space-y-4">
                    {/* Mock Resume Header */}
                    <div className="text-center border-b border-border pb-4">
                      <h4 className="font-bold text-lg">KANCHARLA BHARGAV RAMESH</h4>
                      <p className="text-sm text-muted-foreground">Aspiring AI/ML Engineer & Web Developer</p>
                      <p className="text-xs text-muted-foreground">226m1a4226@bvcr.edu.in | +91 9182797915</p>
                    </div>
                    
                    {/* Mock Resume Sections */}
                    <div className="space-y-3">
                      <div>
                        <h5 className="font-semibold text-sm border-b border-muted pb-1">EDUCATION</h5>
                        <div className="text-xs text-muted-foreground mt-1 space-y-1">
                          <p>B.Tech Computer Science & Engineering</p>
                          <p>Minor in AI/ML - IIT Guwahati</p>
                        </div>
                      </div>
                      
                      <div>
                        <h5 className="font-semibold text-sm border-b border-muted pb-1">EXPERIENCE</h5>
                        <div className="text-xs text-muted-foreground mt-1 space-y-1">
                          <p>DRDO - Summer Research Intern</p>
                          <p>Oracle India - Software Development Intern</p>
                          <p>TechStart Solutions - Full Stack Intern</p>
                        </div>
                      </div>
                      
                      <div>
                        <h5 className="font-semibold text-sm border-b border-muted pb-1">SKILLS</h5>
                        <div className="text-xs text-muted-foreground mt-1">
                          <p>Python, Java, JavaScript, React, Spring Boot...</p>
                        </div>
                      </div>
                      
                      <div>
                        <h5 className="font-semibold text-sm border-b border-muted pb-1">PROJECTS</h5>
                        <div className="text-xs text-muted-foreground mt-1 space-y-1">
                          <p>Expense Tracker App</p>
                          <p>AI Sentiment Analysis Tool</p>
                          <p>Gas Booking System</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* PDF Icon Overlay */}
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-red-500 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-lg">
                  PDF
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Resume;
