import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { DollarSign, Users, Activity, TrendingUp, ArrowUp, ArrowDown } from "lucide-react";

const Dashboard = () => {
  const metrics = [
    {
      icon: DollarSign,
      label: "Total Portfolio Value",
      value: "$2,450,000",
      change: "+12.5%",
      positive: true,
    },
    {
      icon: Users,
      label: "Active Clients",
      value: "148",
      change: "+8",
      positive: true,
    },
    {
      icon: Activity,
      label: "Risk Score",
      value: "7.2/10",
      change: "-0.3",
      positive: false,
    },
    {
      icon: TrendingUp,
      label: "Monthly Returns",
      value: "+18.4%",
      change: "+2.1%",
      positive: true,
    },
  ];

  const activities = [
    { title: "Activity Item 1", time: "2 hours ago" },
    { title: "Activity Item 2", time: "2 hours ago" },
    { title: "Activity Item 3", time: "2 hours ago" },
    { title: "Activity Item 4", time: "2 hours ago" },
  ];

  const quickActions = [
    "Run Research Analysis",
    "Review Portfolio",
    "Check Risk Metrics",
    "Generate Report",
  ];

  const alerts = [
    { message: "Alert Message 1", time: "Just now" },
    { message: "Alert Message 2", time: "Just now" },
    { message: "Alert Message 3", time: "Just now" },
  ];

  return (
    <DashboardLayout>
      <div className="p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Dashboard Overview</h1>
          <p className="text-muted-foreground">Monitor your portfolio performance and key metrics</p>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {metrics.map((metric, index) => {
            const Icon = metric.icon;
            return (
              <Card key={index}>
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <div className={cn(
                      "flex items-center gap-1 text-xs font-medium",
                      metric.positive ? "text-success" : "text-destructive"
                    )}>
                      {metric.positive ? (
                        <ArrowUp className="h-3 w-3" />
                      ) : (
                        <ArrowDown className="h-3 w-3" />
                      )}
                      {metric.change}
                    </div>
                  </div>
                  <div className="text-2xl font-bold text-foreground mb-1">{metric.value}</div>
                  <div className="text-sm text-muted-foreground">{metric.label}</div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Recent Activity */}
          <Card className="lg:col-span-1">
            <CardContent className="pt-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Recent Activity</h3>
              <div className="space-y-4">
                {activities.map((activity, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-muted flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground">{activity.title}</p>
                      <p className="text-xs text-muted-foreground">{activity.time}</p>
                    </div>
                    <Button variant="ghost" size="sm" className="text-primary hover:text-primary">
                      View
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Performance Overview */}
          <Card className="lg:col-span-2">
            <CardContent className="pt-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Performance Overview</h3>
              <div className="h-64 flex items-center justify-center bg-muted/30 rounded-lg">
                <p className="text-muted-foreground">Chart visualization area</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mt-6">
          {/* Quick Actions */}
          <Card>
            <CardContent className="pt-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h3>
              <div className="space-y-3">
                {quickActions.map((action, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    className="w-full justify-start text-foreground hover:bg-secondary"
                  >
                    {action}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Alerts */}
          <Card>
            <CardContent className="pt-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Alerts & Notifications</h3>
              <div className="space-y-3">
                {alerts.map((alert, index) => (
                  <div key={index} className="p-3 rounded-lg bg-muted/50">
                    <p className="text-sm font-medium text-foreground">{alert.message}</p>
                    <p className="text-xs text-muted-foreground mt-1">{alert.time}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(" ");
}

export default Dashboard;
