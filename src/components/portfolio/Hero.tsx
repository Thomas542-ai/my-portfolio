import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowDown, Brain, Code, Database } from "lucide-react";

const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative bg-gradient-accent pt-20">
      <div className="container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto animate-fade-in">
          {/* Floating AI Icons */}
          <div className="relative">
            <Brain className="absolute -top-10 -left-10 h-8 w-8 text-primary/30 animate-float" />
            <Code className="absolute -top-16 right-20 h-6 w-6 text-primary/20 animate-float" style={{ animationDelay: "1s" }} />
            <Database className="absolute -bottom-5 -right-5 h-7 w-7 text-primary/25 animate-float" style={{ animationDelay: "2s" }} />
          </div>

          <div className="mb-6">
            <Badge variant="secondary" className="mb-4">
              AI & Machine Learning Specialist
            </Badge>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
            Thomas Robert
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Python developer specializing in <span className="text-primary font-semibold">AI-powered recommendation systems</span> 
            and cutting-edge machine learning solutions. From the Philippines, building the future of intelligent applications.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button 
              size="lg" 
              onClick={() => scrollToSection("projects")}
              className="bg-gradient-primary text-primary-foreground hover:opacity-90 shadow-primary"
            >
              View My Projects
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              onClick={() => scrollToSection("about")}
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
            >
              Learn More About Me
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-2xl mx-auto">
            <div className="bg-card/50 backdrop-blur-sm p-4 rounded-lg border border-border/50">
              <h3 className="font-semibold text-primary mb-2">AI Systems</h3>
              <p className="text-sm text-muted-foreground">Recommendation engines, model design & deployment</p>
            </div>
            <div className="bg-card/50 backdrop-blur-sm p-4 rounded-lg border border-border/50">
              <h3 className="font-semibold text-primary mb-2">Data Processing</h3>
              <p className="text-sm text-muted-foreground">Large-scale data pipelines & optimization</p>
            </div>
            <div className="bg-card/50 backdrop-blur-sm p-4 rounded-lg border border-border/50">
              <h3 className="font-semibold text-primary mb-2">Python Expertise</h3>
              <p className="text-sm text-muted-foreground">Advanced Python development & architecture</p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ArrowDown className="h-6 w-6 text-primary" />
      </div>
    </section>
  );
};

export default Hero;