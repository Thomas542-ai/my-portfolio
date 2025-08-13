import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github, Brain, TrendingUp, Users, Zap } from "lucide-react";

const Projects = () => {
  const projects = [
    {
      title: "AI-Powered Recommendation Engine",
      description: "Built a sophisticated recommendation system using collaborative filtering and deep learning that increased user engagement by 35%. Implemented real-time model updates and A/B testing framework.",
      technologies: ["Python", "TensorFlow", "Apache Kafka", "Redis", "PostgreSQL", "Docker"],
      highlights: [
        "Real-time personalization for 100k+ users",
        "35% increase in user engagement",
        "Sub-100ms response times",
        "A/B testing framework integration"
      ],
      icon: <Brain className="h-6 w-6" />,
      category: "Machine Learning"
    },
    {
      title: "Scalable Data Processing Pipeline",
      description: "Designed and implemented a distributed data processing system handling 10TB+ daily data ingestion with automated feature engineering and model retraining capabilities.",
      technologies: ["Python", "Apache Spark", "Airflow", "AWS S3", "Elasticsearch", "Kubernetes"],
      highlights: [
        "Processes 10TB+ data daily",
        "Automated feature engineering",
        "99.9% uptime reliability",
        "Cost reduction of 40%"
      ],
      icon: <TrendingUp className="h-6 w-6" />,
      category: "Data Engineering"
    },
    {
      title: "Intelligent User Behavior Analytics",
      description: "Developed an ML-powered analytics platform that identifies user patterns and predicts churn with 89% accuracy. Includes interactive dashboards and automated alerting system.",
      technologies: ["Python", "Scikit-learn", "FastAPI", "React", "Plotly", "MongoDB"],
      highlights: [
        "89% churn prediction accuracy",
        "Interactive ML dashboards",
        "Automated alerting system",
        "Real-time behavior tracking"
      ],
      icon: <Users className="h-6 w-6" />,
      category: "Analytics"
    },
    {
      title: "Neural Network Optimization Framework",
      description: "Created a custom framework for hyperparameter optimization and neural architecture search, reducing model training time by 60% while improving accuracy by 12%.",
      technologies: ["Python", "PyTorch", "Optuna", "MLflow", "CUDA", "FastAPI"],
      highlights: [
        "60% reduction in training time",
        "12% accuracy improvement",
        "Automated architecture search",
        "Custom optimization algorithms"
      ],
      icon: <Zap className="h-6 w-6" />,
      category: "Deep Learning"
    }
  ];

  return (
    <section id="projects" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Featured Projects</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Showcasing my expertise in AI, machine learning, and scalable system design through real-world applications
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <Card key={index} className="border-border/50 hover:shadow-primary transition-all duration-300 bg-card/80 backdrop-blur-sm">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="bg-primary/10 p-2 rounded-lg text-primary">
                        {project.icon}
                      </div>
                      <div>
                        <CardTitle className="text-xl mb-2">{project.title}</CardTitle>
                        <Badge variant="secondary" className="text-xs">
                          {project.category}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <p className="text-muted-foreground leading-relaxed">
                    {project.description}
                  </p>

                  <div>
                    <h4 className="font-semibold mb-3 text-primary">Key Achievements:</h4>
                    <ul className="space-y-2">
                      {project.highlights.map((highlight, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-3">Technologies Used:</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, idx) => (
                        <Badge key={idx} variant="outline" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-3 pt-4">
                    <Button variant="outline" size="sm" className="flex-1">
                      <Github className="h-4 w-4 mr-2" />
                      Case Study
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Demo
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;