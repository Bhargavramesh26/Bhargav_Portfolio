import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import MinorCourse from "@/components/MinorCourse";
import Certifications from "@/components/Certifications";
import Internships from "@/components/Internships";
import Resume from "@/components/Resume";
import Contact from "@/components/Contact";

const Index = () => {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <MinorCourse />
        <Certifications />
        <Internships />
        <Resume />
        <Contact />
      </main>
      
      {/* Footer */}
      <footer className="bg-secondary-dark text-secondary-foreground py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="mb-4">
            © 2024 Kancharla Bhargav Ramesh. Built with React, TypeScript, and Tailwind CSS.
          </p>
          <p className="text-sm text-muted-foreground">
            Designed and developed with ❤️ for creating meaningful connections and opportunities.
          </p>
        </div>
      </footer>
    </>
  );
};

export default Index;
