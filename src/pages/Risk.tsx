import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Shield, Activity, TrendingDown, AlertTriangle } from "lucide-react";

const Risk = () => {
  const metrics = [
    { icon: Shield, label: "Overall Risk Score", value: "7.2/10", iconBg: "bg-primary/10", iconColor: "text-primary" },
    { icon: Activity, label: "Volatility Index", value: "16.4%", iconBg: "bg-warning/10", iconColor: "text-warning" },
    { icon: TrendingDown, label: "Max Drawdown", value: "-8.2%", iconBg: "bg-destructive/10", iconColor: "text-destructive" },
    { icon: AlertTriangle, label: "Active Alerts", value: "4", iconBg: "bg-info/10", iconColor: "text-info" },
  ];

  const riskFactors = [
    { name: "Market Volatility", impact: "High", score: 7.5, progress: 75, color: "bg-destructive" },
    { name: "Concentration Risk", impact: "Medium", score: 5.2, progress: 52, color: "bg-warning" },
    { name: "Currency Exposure", impact: "Low", score: 3.1, progress: 31, color: "bg-success" },
    { name: "Liquidity Risk", impact: "Low", score: 2.8, progress: 28, color: "bg-success" },
  ];

  const alerts = [
    { title: "High Market Volatility", description: "Tech sector showing increased volatility", severity: "destructive" },
    { title: "Portfolio Concentration", description: "35% allocation in single sector", severity: "warning" },
    { title: "Review Required", description: "Quarterly risk assessment due", severity: "info" },
  ];

  const mitigationStrategies = [
    "Diversify tech holdings across multiple sub-sectors",
    "Implement stop-loss orders for high-volatility assets",
    "Hedge currency exposure in international holdings",
    "Review and adjust position sizes quarterly",
    "Monitor correlation between portfolio assets",
    "Increase allocation in stable, low-risk instruments",
  ];

  return (
    <DashboardLayout>
      <div className="p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Risk Agent</h1>
          <p className="text-muted-foreground">Advanced risk assessment and mitigation strategies</p>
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

        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          {/* Risk Factors Analysis */}
          <Card>
            <CardContent className="pt-6">
              <h3 className="text-lg font-semibold text-foreground mb-6">Risk Factors Analysis</h3>
              <div className="space-y-6">
                {riskFactors.map((factor, i) => (
                  <div key={i}>
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <span className="text-sm font-medium text-foreground">{factor.name}</span>
                        <p className="text-xs text-muted-foreground">Impact Score</p>
                      </div>
                      <div className="text-right">
                        <span className={`text-sm font-medium ${
                          factor.impact === "High" ? "text-destructive" : 
                          factor.impact === "Medium" ? "text-warning" : "text-success"
                        }`}>
                          {factor.impact}
                        </span>
                        <p className="text-xs text-muted-foreground">{factor.score}/10</p>
                      </div>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div className={`h-full ${factor.color}`} style={{ width: `${factor.progress}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Risk Distribution */}
          <Card>
            <CardContent className="pt-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Risk Distribution</h3>
              <div className="h-64 flex items-center justify-center bg-muted/30 rounded-lg">
                <p className="text-muted-foreground">Risk distribution chart</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Active Risk Alerts */}
        <Card className="mb-6">
          <CardContent className="pt-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">Active Risk Alerts</h3>
            <div className="space-y-3">
              {alerts.map((alert, i) => (
                <div key={i} className={`p-4 rounded-lg border-2 ${
                  alert.severity === "destructive" ? "border-destructive bg-destructive/5" :
                  alert.severity === "warning" ? "border-warning bg-warning/5" :
                  "border-info bg-info/5"
                }`}>
                  <div className="flex items-start gap-3">
                    <AlertTriangle className={`h-5 w-5 mt-0.5 ${
                      alert.severity === "destructive" ? "text-destructive" :
                      alert.severity === "warning" ? "text-warning" :
                      "text-info"
                    }`} />
                    <div>
                      <h4 className="font-medium text-foreground mb-1">{alert.title}</h4>
                      <p className="text-sm text-muted-foreground">{alert.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* AI-Recommended Mitigation Strategies */}
        <Card>
          <CardContent className="pt-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">AI-Recommended Mitigation Strategies</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
              {mitigationStrategies.map((strategy, i) => (
                <div key={i} className="p-4 rounded-lg border border-border bg-card hover:bg-accent/5 transition-colors">
                  <p className="text-sm text-foreground">{strategy}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default Risk;
