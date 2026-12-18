import { Download, FileText, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";

const RESUME_URL = "/Bhargav_Ramesh_Resume.pdf";

const Resume = () => {
  const resumeHighlights = [
    "Python application development and RESTful API integration",
    "Flask, Spring Boot, Spring Data JPA, Thymeleaf and MySQL",
    "Python & Data Intern experience at SmartBridge Educational Services",
    "Software Development Intern experience at Infosys SpringBoard",
    "Train Delay Prediction Using Weather Factors and Fuel Agency Operations Suite",
    "Credit-Linked Program in AI & ML at IIT Guwahati"
  ];

  return (
    <section id="resume" className="py-12 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="portfolio-card portfolio-card-hover animate-fade-in">
            <div className="grid lg:grid-cols-2 gap-8 items-start">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <FileText className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold">My Resume</h3>
                    <p className="text-muted-foreground">Current PDF version</p>
                  </div>
                </div>

                <p className="text-muted-foreground mb-6 leading-relaxed">
                  View or download my resume to learn about my education, technical skills,
                  internship experience, projects, certifications, and languages.
                </p>

                <div className="mb-6">
                  <h4 className="font-semibold mb-3">Resume Highlights</h4>
                  <ul className="space-y-2">
                    {resumeHighlights.map((highlight) => (
                      <li key={highlight} className="text-sm text-muted-foreground flex items-start gap-2">
                        <span className="w-1 h-1 bg-primary rounded-full mt-2 flex-shrink-0" />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Button asChild className="btn-gradient flex-1 sm:flex-none">
                    <a href={RESUME_URL} download="Bhargav_Ramesh_Resume.pdf">
                      <Download className="w-4 h-4 mr-2" />
                      Download PDF
                    </a>
                  </Button>
                  <Button asChild variant="outline" className="flex-1 sm:flex-none">
                    <a href={RESUME_URL} target="_blank" rel="noopener noreferrer">
                      <Eye className="w-4 h-4 mr-2" />
                      Preview Online
                    </a>
                  </Button>
                </div>
              </div>

              <div className="w-full overflow-hidden rounded-lg border border-border bg-background shadow-lg">
                <iframe
                  src={`${RESUME_URL}#page=1&view=FitH`}
                  title="Bhargav Ramesh resume preview"
                  className="w-full h-[520px]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Resume;
