import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Brain, Code, Database, Cloud, GitBranch, LineChart } from "lucide-react";

const Skills = () => {
  const skillCategories = [
    {
      title: "AI & Machine Learning",
      icon: <Brain className="h-6 w-6" />,
      skills: [
        { name: "Deep Learning (TensorFlow, PyTorch)", level: 90 },
        { name: "Recommendation Systems", level: 95 },
        { name: "Natural Language Processing", level: 85 },
        { name: "Computer Vision", level: 80 },
        { name: "Reinforcement Learning", level: 75 }
      ]
    },
    {
      title: "Programming & Development",
      icon: <Code className="h-6 w-6" />,
      skills: [
        { name: "Python (Advanced)", level: 95 },
        { name: "FastAPI / Flask", level: 90 },
        { name: "JavaScript/TypeScript", level: 80 },
        { name: "SQL & NoSQL", level: 85 },
        { name: "System Design", level: 88 }
      ]
    },
    {
      title: "Data & Analytics",
      icon: <Database className="h-6 w-6" />,
      skills: [
        { name: "Data Pipeline Design", level: 92 },
        { name: "Apache Spark / Kafka", level: 88 },
        { name: "Statistical Analysis", level: 90 },
        { name: "Feature Engineering", level: 93 },
        { name: "A/B Testing", level: 85 }
      ]
    },
    {
      title: "Cloud & DevOps",
      icon: <Cloud className="h-6 w-6" />,
      skills: [
        { name: "AWS / GCP", level: 87 },
        { name: "Docker / Kubernetes", level: 85 },
        { name: "CI/CD Pipelines", level: 82 },
        { name: "Model Deployment", level: 90 },
        { name: "Monitoring & Logging", level: 80 }
      ]
    }
  ];

  const tools = [
    "Python", "TensorFlow", "PyTorch", "Scikit-learn", "Pandas", "NumPy",
    "Apache Spark", "Kafka", "Airflow", "PostgreSQL", "MongoDB", "Redis",
    "AWS", "GCP", "Docker", "Kubernetes", "FastAPI", "Flask", "React",
    "Git", "MLflow", "Jupyter", "Plotly", "Elasticsearch"
  ];

  return (
    <section id="skills" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Skills & Expertise</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              A comprehensive skill set spanning AI development, data engineering, and scalable system design
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {skillCategories.map((category, index) => (
              <Card key={index} className="border-border/50 hover:shadow-primary transition-all duration-300">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <div className="bg-primary/10 p-2 rounded-lg text-primary">
                      {category.icon}
                    </div>
                    {category.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {category.skills.map((skill, idx) => (
                      <div key={idx} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium">{skill.name}</span>
                          <span className="text-sm text-muted-foreground">{skill.level}%</span>
                        </div>
                        <Progress value={skill.level} className="h-2" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <div className="bg-primary/10 p-2 rounded-lg text-primary">
                  <GitBranch className="h-6 w-6" />
                </div>
                Technologies & Tools
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {tools.map((tool, index) => (
                  <Badge 
                    key={index} 
                    variant="secondary" 
                    className="hover:bg-primary hover:text-primary-foreground transition-colors cursor-default"
                  >
                    {tool}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="mt-12 text-center">
            <div className="bg-gradient-accent p-8 rounded-lg border border-border/50">
              <h3 className="text-2xl font-bold mb-4 text-primary">Specialized in Emerging Technologies</h3>
              <p className="text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                As an AI specialist in the Philippines, I focus on bringing cutting-edge technologies to markets 
                where these solutions are still emerging. My expertise lies in making complex AI systems accessible 
                and practical for real-world applications.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;