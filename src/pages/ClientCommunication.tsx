import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MessageSquare, Users, Mail, Calendar, Phone, Send, Search } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const ClientCommunication = () => {
  const [selectedClient, setSelectedClient] = useState(0);

  const metrics = [
    { icon: MessageSquare, label: "Active Conversations", value: "24", iconBg: "bg-primary/10", iconColor: "text-primary" },
    { icon: Users, label: "Total Clients", value: "148", iconBg: "bg-info/10", iconColor: "text-info" },
    { icon: Mail, label: "Emails Sent", value: "342", iconBg: "bg-success/10", iconColor: "text-success" },
    { icon: Calendar, label: "Scheduled Meetings", value: "8", iconBg: "bg-warning/10", iconColor: "text-warning" },
  ];

  const clients = [
    { name: "John Anderson", lastMessage: "2 hours ago", unread: 2, active: true },
    { name: "Sarah Mitchell", lastMessage: "1 day ago", unread: 0, active: false },
    { name: "Robert Chen", lastMessage: "3 hours ago", unread: 1, active: false },
    { name: "Emily Davis", lastMessage: "2 days ago", unread: 0, active: false },
    { name: "Michael Brown", lastMessage: "3 hours ago", unread: 2, active: false },
  ];

  const messages = [
    { from: "client", text: "Can we discuss my portfolio allocation?", time: "10:30 AM" },
    { from: "agent", text: "Thank you! Looking forward to your insights.", time: "10:36 AM" },
    { from: "agent", text: "Of course! I'll review it and get back to you shortly.", time: "10:37 AM" },
  ];

  const scheduledComms = [
    { title: "Portfolio Review Call", client: "John Anderson", time: "Today, 2:00 PM" },
    { title: "Quarterly Update Email", client: "All Clients", time: "Tomorrow, 9:00 AM" },
    { title: "Risk Assessment Meeting", client: "Sarah Mitchell", time: "Nov 7, 10:00 AM" },
  ];

  const aiInsights = [
    { text: "5 clients showed interest in ESG investments this month", color: "text-info" },
    { text: "Response time improved by 23% this quarter", color: "text-success" },
    { text: "3 clients haven't been contacted in 30+ days", color: "text-warning" },
  ];

  const quickActions = [
    "Send Bulk Update",
    "Schedule Meeting",
    "Generate Report",
    "Export Conversations",
  ];

  return (
    <DashboardLayout>
      <div className="p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Client Communication Agent</h1>
          <p className="text-muted-foreground">Streamlined client engagement and communication</p>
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

        <div className="grid lg:grid-cols-12 gap-6 mb-6">
          {/* Clients List */}
          <Card className="lg:col-span-3">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-foreground">Clients</h3>
                <Button variant="ghost" size="icon">
                  <Users className="h-4 w-4" />
                </Button>
              </div>
              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search clients..." className="pl-9" />
              </div>
              <div className="space-y-2">
                {clients.map((client, i) => (
                  <div
                    key={i}
                    onClick={() => setSelectedClient(i)}
                    className={`p-3 rounded-lg cursor-pointer transition-colors ${
                      selectedClient === i ? "bg-primary/10" : "hover:bg-accent/5"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10">
                        <AvatarFallback>{client.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-medium text-foreground truncate">{client.name}</p>
                          {client.unread > 0 && (
                            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] text-primary-foreground">
                              {client.unread}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground">{client.lastMessage}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Chat Area */}
          <Card className="lg:col-span-6">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-4 pb-4 border-b border-border">
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarFallback>JA</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium text-foreground">{clients[selectedClient].name}</p>
                    <p className="text-xs text-success">Active now</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="icon">
                    <Phone className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon">
                    <Mail className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="h-96 overflow-y-auto mb-4 space-y-4">
                {messages.map((msg, i) => (
                  <div key={i} className={`flex ${msg.from === "agent" ? "justify-end" : "justify-start"}`}>
                    <div className={`max-w-[70%] rounded-lg p-3 ${
                      msg.from === "agent" ? "bg-primary text-primary-foreground" : "bg-muted"
                    }`}>
                      <p className="text-sm">{msg.text}</p>
                      <p className={`text-xs mt-1 ${msg.from === "agent" ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
                        {msg.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <Input placeholder="Type your message..." />
                <Button size="icon">
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Sidebar Info */}
          <div className="lg:col-span-3 space-y-6">
            <Card>
              <CardContent className="pt-6">
                <h3 className="text-lg font-semibold text-foreground mb-4">Scheduled Communications</h3>
                <div className="space-y-3">
                  {scheduledComms.map((item, i) => (
                    <div key={i} className="p-3 rounded-lg border border-border">
                      <p className="text-sm font-medium text-foreground mb-1">{item.title}</p>
                      <p className="text-xs text-muted-foreground">{item.client}</p>
                      <p className="text-xs text-muted-foreground">{item.time}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <h3 className="text-lg font-semibold text-foreground mb-4">AI-Generated Insights</h3>
                <div className="space-y-3">
                  {aiInsights.map((insight, i) => (
                    <div key={i} className="p-3 rounded-lg bg-muted/50">
                      <p className={`text-sm ${insight.color}`}>{insight.text}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <h3 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h3>
                <div className="space-y-2">
                  {quickActions.map((action, i) => (
                    <Button key={i} variant="outline" className="w-full justify-start" size="sm">
                      {action}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default ClientCommunication;
