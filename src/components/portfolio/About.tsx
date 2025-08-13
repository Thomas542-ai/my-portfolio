import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Brain, Code, Globe, Zap } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">About Me</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              A passionate Filipino developer bridging the gap between traditional development and AI innovation
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-bold mb-4 text-primary">My Journey</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Based in the Philippines, I'm pioneering AI development in a field that's still emerging in our region. 
                  My recent experience at a cutting-edge startup focused on building AI-powered recommendation systems 
                  has given me deep expertise in model design, data processing, and production deployment.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  I specialize in Python development with a strong focus on machine learning and artificial intelligence. 
                  My work involves creating intelligent systems that can process vast amounts of data and provide 
                  meaningful insights and recommendations.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  What sets me apart is my ability to bridge theoretical AI concepts with practical, scalable solutions 
                  that deliver real business value.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary">Machine Learning</Badge>
                <Badge variant="secondary">Data Science</Badge>
                <Badge variant="secondary">AI Systems</Badge>
                <Badge variant="secondary">Python Expert</Badge>
                <Badge variant="secondary">Cloud Deployment</Badge>
              </div>
            </div>

            <div className="space-y-6">
              <Card className="border-primary/20 hover:shadow-primary transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-primary/10 p-3 rounded-lg">
                      <Brain className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">AI Innovation</h4>
                      <p className="text-muted-foreground text-sm">
                        Developing cutting-edge recommendation systems and intelligent algorithms 
                        that adapt and learn from user behavior patterns.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-primary/20 hover:shadow-primary transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-primary/10 p-3 rounded-lg">
                      <Code className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Technical Excellence</h4>
                      <p className="text-muted-foreground text-sm">
                        Expert-level Python development with focus on clean, scalable code 
                        and robust system architecture for production environments.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-primary/20 hover:shadow-primary transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-primary/10 p-3 rounded-lg">
                      <Globe className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Global Perspective</h4>
                      <p className="text-muted-foreground text-sm">
                        Bringing international AI standards and practices to the Philippine 
                        tech ecosystem while understanding local market needs.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;