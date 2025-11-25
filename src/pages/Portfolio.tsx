import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { DollarSign, TrendingUp, PieChart, Sparkles } from "lucide-react";

const Portfolio = () => {
  const metrics = [
    { icon: DollarSign, label: "Total Value", value: "$2,450,000", iconBg: "bg-primary/10", iconColor: "text-primary" },
    { icon: TrendingUp, label: "YTD Return", value: "+18.4%", iconBg: "bg-success/10", iconColor: "text-success" },
    { icon: PieChart, label: "Diversification", value: "8.5/10", iconBg: "bg-info/10", iconColor: "text-info" },
    { icon: Sparkles, label: "Allocation Efficiency", value: "92%", iconBg: "bg-warning/10", iconColor: "text-warning" },
  ];

  const allocations = [
    { sector: "Technology", percentage: 35, value: "$857,500", change: "+15.3%", positive: true },
    { sector: "Healthcare", percentage: 25, value: "$612,500", change: "+8.7%", positive: true },
    { sector: "Finance", percentage: 20, value: "$490,000", change: "+12.1%", positive: true },
    { sector: "Energy", percentage: 12, value: "$294,000", change: "-3.4%", positive: false },
    { sector: "Real Estate", percentage: 8, value: "$196,000", change: "+5.9%", positive: true },
  ];

  const recommendations = [
    { title: "Increase Tech Allocation", description: "Strong growth indicators in AI sector", color: "border-success bg-success/5" },
    { title: "Rebalance Energy Holdings", description: "Consider renewable energy transition", color: "border-warning bg-warning/5" },
    { title: "Review Real Estate", description: "Market conditions may impact returns", color: "border-destructive bg-destructive/5" },
  ];

  return (
    <DashboardLayout>
      <div className="p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Portfolio Agent</h1>
          <p className="text-muted-foreground">Intelligent portfolio management and optimization</p>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {metrics.map((metric, i) => (
            <Card key={i}>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3 mb-2">
                  <div className={`p-2 rounded-lg ${metric.iconBg}`}>
                    <metric.icon className={`h-5 w-5 ${metric.iconColor}`} />
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-1">{metric.label}</p>
                <p className="text-2xl font-bold text-foreground">{metric.value}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Asset Allocation */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-foreground">Asset Allocation</h3>
                <Button variant="link" size="sm" className="text-primary">Rebalance</Button>
              </div>
              <div className="space-y-6">
                {allocations.map((item, i) => (
                  <div key={i}>
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <span className="text-sm font-medium text-foreground">{item.sector}</span>
                        <p className="text-xs text-muted-foreground">{item.percentage}%</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-foreground">{item.value}</p>
                        <p className={`text-xs ${item.positive ? "text-success" : "text-destructive"}`}>
                          {item.change}
                        </p>
                      </div>
                    </div>
                    <Progress value={item.percentage} className="h-2" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Portfolio Distribution */}
          <Card>
            <CardContent className="pt-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Portfolio Distribution</h3>
              <div className="h-64 flex items-center justify-center bg-muted/30 rounded-lg mb-4">
                <p className="text-muted-foreground">Pie chart visualization</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* AI Recommendations */}
        <Card className="mt-6">
          <CardContent className="pt-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">AI Recommendations</h3>
            <div className="grid md:grid-cols-3 gap-4">
              {recommendations.map((rec, i) => (
                <div key={i} className={`p-4 rounded-lg border-2 ${rec.color} transition-colors`}>
                  <h4 className="font-medium text-foreground mb-2">{rec.title}</h4>
                  <p className="text-sm text-muted-foreground">{rec.description}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default Portfolio;
