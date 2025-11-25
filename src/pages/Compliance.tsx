import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, CheckCircle2, Clock, AlertCircle, Download } from "lucide-react";

const Compliance = () => {
  const metrics = [
    { icon: FileText, label: "Compliance Score", value: "94%", iconBg: "bg-success/10", iconColor: "text-success" },
    { icon: CheckCircle2, label: "Items Compliant", value: "87/92", iconBg: "bg-primary/10", iconColor: "text-primary" },
    { icon: Clock, label: "Pending Reviews", value: "5", iconBg: "bg-warning/10", iconColor: "text-warning" },
    { icon: AlertCircle, label: "Issues Found", value: "2", iconBg: "bg-destructive/10", iconColor: "text-destructive" },
  ];

  const checklist = [
    { item: "KYC Verification", lastCheck: "2 days ago", status: "complete", dueIn: "In 28 days" },
    { item: "AML Screening", lastCheck: "1 day ago", status: "complete", dueIn: "In 29 days" },
    { item: "Risk Assessment", lastCheck: "5 days ago", status: "pending", dueIn: "Overdue" },
    { item: "Transaction Monitoring", lastCheck: "1 hour ago", status: "complete", dueIn: "In 30 days" },
    { item: "Client Suitability", lastCheck: "3 days ago", status: "complete", dueIn: "In 27 days" },
    { item: "Regulatory Reporting", lastCheck: "1 week ago", status: "issue", dueIn: "Action Required" },
  ];

  const reports = [
    { title: "Monthly Compliance Report", date: "November 2025", size: "2.4 MB" },
    { title: "KYC Audit Summary", date: "October 2025", size: "1.3 MB" },
    { title: "Transaction Monitoring Log", date: "November 2025", size: "4.1 MB" },
  ];

  const requiredActions = [
    { title: "Update Regulatory Report", description: "Q4 filing due in 3 days", severity: "destructive" },
    { title: "Complete Risk Assessment", description: "5 clients pending review", severity: "warning" },
  ];

  const regulatoryUpdates = [
    { title: "New AML Guidelines", date: "Nov 1, 2025" },
    { title: "Updated KYC Requirements", date: "Oct 28, 2025" },
    { title: "Transaction Threshold Changes", date: "Oct 15, 2025" },
  ];

  return (
    <DashboardLayout>
      <div className="p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Compliance Agent</h1>
          <p className="text-muted-foreground">Automated compliance monitoring and regulatory reporting</p>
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
          {/* Compliance Checklist */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-foreground">Compliance Checklist</h3>
                <Button variant="outline" size="sm">Run Full Audit</Button>
              </div>
              <div className="space-y-3">
                {checklist.map((item, i) => (
                  <div key={i} className="p-4 rounded-lg border border-border bg-card">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        {item.status === "complete" && <CheckCircle2 className="h-5 w-5 text-success" />}
                        {item.status === "pending" && <Clock className="h-5 w-5 text-warning" />}
                        {item.status === "issue" && <AlertCircle className="h-5 w-5 text-destructive" />}
                        <span className="font-medium text-foreground">{item.item}</span>
                      </div>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        item.status === "complete" ? "bg-success/10 text-success" :
                        item.status === "pending" ? "bg-warning/10 text-warning" :
                        "bg-destructive/10 text-destructive"
                      }`}>
                        {item.status === "complete" ? "Complete" : 
                         item.status === "pending" ? "Pending" : "Issue"}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground ml-8">
                      <span>Last check: {item.lastCheck}</span>
                      <span className={item.dueIn === "Overdue" || item.dueIn === "Action Required" ? "text-destructive" : ""}>
                        {item.dueIn}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Reports & Required Actions */}
          <div className="space-y-6">
            <Card>
              <CardContent className="pt-6">
                <h3 className="text-lg font-semibold text-foreground mb-4">Recent Reports</h3>
                <div className="space-y-3">
                  {reports.map((report, i) => (
                    <div key={i} className="flex items-center justify-between p-3 rounded-lg border border-border">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-primary/10">
                          <FileText className="h-4 w-4 text-primary" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-foreground">{report.title}</p>
                          <p className="text-xs text-muted-foreground">{report.date} • {report.size}</p>
                        </div>
                      </div>
                      <Button variant="ghost" size="icon">
                        <Download className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <h3 className="text-lg font-semibold text-foreground mb-4">Required Actions</h3>
                <div className="space-y-3">
                  {requiredActions.map((action, i) => (
                    <div key={i} className={`p-4 rounded-lg border-2 ${
                      action.severity === "destructive" ? "border-destructive bg-destructive/5" : "border-warning bg-warning/5"
                    }`}>
                      <div className="flex items-start gap-3">
                        <AlertCircle className={`h-5 w-5 mt-0.5 ${
                          action.severity === "destructive" ? "text-destructive" : "text-warning"
                        }`} />
                        <div>
                          <h4 className="font-medium text-foreground mb-1">{action.title}</h4>
                          <p className="text-sm text-muted-foreground">{action.description}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Regulatory Updates */}
        <Card>
          <CardContent className="pt-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">Regulatory Updates</h3>
            <div className="space-y-3">
              {regulatoryUpdates.map((update, i) => (
                <div key={i} className="p-4 rounded-lg border border-border bg-card hover:bg-accent/5 transition-colors">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-foreground">{update.title}</span>
                    <span className="text-xs text-muted-foreground">{update.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default Compliance;
