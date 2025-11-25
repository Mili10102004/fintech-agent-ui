import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Search, Briefcase, Shield, FileText, MessageSquare, TrendingUp } from "lucide-react";
import Header from "@/components/Header";

const Landing = () => {
  const agents = [
    {
      icon: Search,
      title: "Research Agent",
      description: "AI-powered market research and analysis",
    },
    {
      icon: Briefcase,
      title: "Portfolio Agent",
      description: "Intelligent portfolio management and optimization",
    },
    {
      icon: Shield,
      title: "Risk Agent",
      description: "Advanced risk assessment and mitigation",
    },
    {
      icon: FileText,
      title: "Compliance Agent",
      description: "Automated compliance monitoring and reporting",
    },
    {
      icon: MessageSquare,
      title: "Client Communication",
      description: "Streamlined client engagement and updates",
    },
    {
      icon: TrendingUp,
      title: "Real-time Analytics",
      description: "Live market data and predictive insights",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="container px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
              AI for Smart Financial Decisions
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Chanakya is an intelligent FinTech platform that leverages AI agents to transform how you manage investments, assess risks, and communicate with clients. Make smarter decisions with real-time insights and automation.
            </p>
            <div className="flex gap-4">
              <Button asChild size="lg">
                <Link to="/signup">Get Started</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/about">Learn More</Link>
              </Button>
            </div>
          </div>
          
          <div className="flex justify-center lg:justify-end">
            <div className="w-64 h-64 rounded-full bg-primary/10 flex items-center justify-center">
              <div className="w-48 h-48 rounded-full bg-primary flex items-center justify-center">
                <TrendingUp className="w-24 h-24 text-primary-foreground" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI Agents Section */}
      <section className="container px-6 py-20 bg-muted/30">
        <div className="text-center mb-16">
          <h3 className="text-3xl font-bold text-foreground mb-4">Powerful AI Agents</h3>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Our suite of specialized AI agents work together to provide comprehensive financial intelligence
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {agents.map((agent, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardContent className="pt-8 pb-6 text-center">
                <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center mx-auto mb-4">
                  <agent.icon className="w-8 h-8 text-primary-foreground" />
                </div>
                <h4 className="text-lg font-semibold text-foreground mb-2">{agent.title}</h4>
                <p className="text-sm text-muted-foreground">{agent.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container px-6 py-20">
        <Card className="max-w-4xl mx-auto bg-card shadow-lg">
          <CardContent className="pt-12 pb-12 text-center">
            <h3 className="text-3xl font-bold text-foreground mb-4">
              Ready to Transform Your Financial Operations?
            </h3>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join leading financial institutions using Chanakya to streamline operations and drive better outcomes
            </p>
            <Button asChild size="lg">
              <Link to="/signup">Start Free Trial</Link>
            </Button>
          </CardContent>
        </Card>
      </section>
    </div>
  );
};

export default Landing;
