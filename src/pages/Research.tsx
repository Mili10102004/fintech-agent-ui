import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Search, BarChart3, FileText, Globe, Download, ArrowUp, ArrowDown } from "lucide-react";

const Research = () => {
  const [activeTab, setActiveTab] = useState("market");

  const marketIndices = [
    { name: "S&P 500", value: "4,567.89", change: "+2.34%", positive: true },
    { name: "NASDAQ", value: "14,234.56", change: "+1.89%", positive: true },
    { name: "DOW JONES", value: "35,678.90", change: "-0.45%", positive: false },
    { name: "VOLATILITY", value: "15.67", change: "-3.21%", positive: false },
  ];

  const sectors = [
    { name: "Technology", performance: 85, change: "+3.45%" },
    { name: "Healthcare", performance: 72, change: "+1.23%" },
    { name: "Finance", performance: 68, change: "-0.87%" },
    { name: "Energy", performance: 56, change: "+2.10%" },
    { name: "Consumer Goods", performance: 64, change: "-1.45%" },
    { name: "Real Estate", performance: 48, change: "-2.34%" },
  ];

  const reports = [
    { title: "Q4 2025 Market Analysis Report", date: "Nov 15, 2025", type: "Quarterly", size: "2.4 MB" },
    { title: "Technology Sector Deep Dive", date: "Nov 12, 2025", type: "Sector Analysis", size: "3.1 MB" },
    { title: "Global Markets Overview", date: "Nov 10, 2025", type: "Market Research", size: "1.8 MB" },
    { title: "ESG Investment Opportunities", date: "Nov 8, 2025", type: "Special Report", size: "2.9 MB" },
    { title: "Cryptocurrency Market Update", date: "Nov 5, 2025", type: "Market Research", size: "1.5 MB" },
  ];

  const reportTemplates = [
    "Market Analysis",
    "Sector Report",
    "Investment Thesis",
    "Risk Assessment",
    "Performance Review",
    "Custom Template",
  ];

  return (
    <DashboardLayout>
      <div className="p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Research Agent</h1>
          <p className="text-muted-foreground">AI-powered market research and financial analysis</p>
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative max-w-3xl">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Search companies, sectors, or market trends..."
              className="pl-10 h-12"
            />
            <Button className="absolute right-2 top-1/2 -translate-y-1/2" size="sm">
              <Search className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full max-w-2xl grid-cols-3">
            <TabsTrigger value="market" className="gap-2">
              <BarChart3 className="h-4 w-4" />
              Market Analysis
            </TabsTrigger>
            <TabsTrigger value="reports" className="gap-2">
              <FileText className="h-4 w-4" />
              Reports
            </TabsTrigger>
            <TabsTrigger value="trends" className="gap-2">
              <Globe className="h-4 w-4" />
              Global Trends
            </TabsTrigger>
          </TabsList>

          {/* Market Analysis Tab */}
          <TabsContent value="market" className="space-y-6">
            {/* Market Indices */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {marketIndices.map((index, i) => (
                <Card key={i}>
                  <CardContent className="pt-6">
                    <p className="text-sm text-muted-foreground mb-2">{index.name}</p>
                    <p className="text-2xl font-bold text-foreground mb-2">{index.value}</p>
                    <div className={`flex items-center gap-1 text-sm font-medium ${
                      index.positive ? "text-success" : "text-destructive"
                    }`}>
                      {index.positive ? <ArrowUp className="h-4 w-4" /> : <ArrowDown className="h-4 w-4" />}
                      {index.change}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Sector Performance */}
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-foreground">Sector Performance</h3>
                  <Button variant="outline" size="sm" className="gap-2">
                    <Download className="h-4 w-4" />
                    Export
                  </Button>
                </div>
                <div className="space-y-4">
                  {sectors.map((sector, i) => (
                    <div key={i}>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-foreground">{sector.name}</span>
                        <div className="flex items-center gap-4">
                          <span className="text-sm text-muted-foreground">{sector.performance}%</span>
                          <span className={`text-sm font-medium ${
                            sector.change.startsWith("+") ? "text-success" : "text-destructive"
                          }`}>
                            {sector.change}
                          </span>
                        </div>
                      </div>
                      <Progress value={sector.performance} className="h-2" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Analysis Charts */}
            <div className="grid lg:grid-cols-2 gap-6">
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-2 mb-4">
                    <BarChart3 className="h-5 w-5 text-primary" />
                    <h3 className="text-lg font-semibold text-foreground">Price Action Analysis</h3>
                  </div>
                  <div className="h-64 flex items-center justify-center bg-muted/30 rounded-lg">
                    <p className="text-muted-foreground">Chart Placeholder</p>
                  </div>
                  <p className="text-sm text-muted-foreground mt-4">
                    Technical indicators suggest bullish momentum in major indices
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Globe className="h-5 w-5 text-primary" />
                    <h3 className="text-lg font-semibold text-foreground">Market Distribution</h3>
                  </div>
                  <div className="h-64 flex items-center justify-center bg-muted/30 rounded-lg">
                    <p className="text-muted-foreground">Distribution Chart</p>
                  </div>
                  <p className="text-sm text-muted-foreground mt-4">
                    Asset allocation across different market segments
                  </p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Reports Tab */}
          <TabsContent value="reports" className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex gap-2">
                <Button variant="outline">All Reports</Button>
                <Button variant="ghost">Quarterly</Button>
                <Button variant="ghost">Annual</Button>
                <Button variant="ghost">Custom</Button>
              </div>
              <Button className="gap-2">
                <FileText className="h-4 w-4" />
                Generate Report
              </Button>
            </div>

            <Card>
              <CardContent className="pt-6">
                <div className="space-y-3">
                  {reports.map((report, i) => (
                    <div key={i} className="flex items-center justify-between p-4 rounded-lg border border-border hover:bg-secondary/50 transition-colors">
                      <div className="flex items-center gap-4">
                        <div className="p-2 rounded-lg bg-primary/10">
                          <FileText className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium text-foreground">{report.title}</p>
                          <div className="flex items-center gap-4 mt-1">
                            <span className="text-xs text-muted-foreground">{report.date}</span>
                            <span className="text-xs text-muted-foreground">•</span>
                            <span className="text-xs text-muted-foreground">{report.type}</span>
                            <span className="text-xs text-muted-foreground">•</span>
                            <span className="text-xs text-muted-foreground">{report.size}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="sm" className="text-success">
                          Ready
                        </Button>
                        <Button variant="ghost" size="icon">
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <h3 className="text-lg font-semibold text-foreground mb-4">Report Templates</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                  {reportTemplates.map((template, i) => (
                    <Card key={i} className="cursor-pointer hover:shadow-md transition-shadow">
                      <CardContent className="pt-6 pb-4 text-center">
                        <FileText className="h-8 w-8 text-primary mx-auto mb-2" />
                        <p className="text-sm font-medium text-foreground">{template}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Global Trends Tab */}
          <TabsContent value="trends" className="space-y-6">
            {/* Regional Analysis */}
            <div className="grid lg:grid-cols-3 gap-6">
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Globe className="h-5 w-5 text-primary" />
                    <h3 className="text-lg font-semibold text-foreground">Americas</h3>
                  </div>
                  <div className="h-40 flex items-center justify-center bg-muted/30 rounded-lg mb-4">
                    <p className="text-muted-foreground text-sm">Regional Chart</p>
                  </div>
                  <p className="text-success text-sm font-medium">↗ +2.8% Growth</p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Globe className="h-5 w-5 text-primary" />
                    <h3 className="text-lg font-semibold text-foreground">Europe</h3>
                  </div>
                  <div className="h-40 flex items-center justify-center bg-muted/30 rounded-lg mb-4">
                    <p className="text-muted-foreground text-sm">Regional Chart</p>
                  </div>
                  <p className="text-success text-sm font-medium">↗ +1.4% Growth</p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Globe className="h-5 w-5 text-primary" />
                    <h3 className="text-lg font-semibold text-foreground">Asia-Pacific</h3>
                  </div>
                  <div className="h-40 flex items-center justify-center bg-muted/30 rounded-lg mb-4">
                    <p className="text-muted-foreground text-sm">Regional Chart</p>
                  </div>
                  <p className="text-success text-sm font-medium">↗ +3.5% Growth</p>
                </CardContent>
              </Card>
            </div>

            {/* Emerging Global Trends */}
            <Card>
              <CardContent className="pt-6">
                <h3 className="text-lg font-semibold text-foreground mb-4">Emerging Global Trends</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-lg border border-border bg-card hover:bg-accent/5 transition-colors">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-medium text-foreground">AI & Automation</h4>
                      <span className="text-xs px-2 py-1 rounded-full bg-destructive/10 text-destructive">High Impact</span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">Rapid adoption across industries driving innovation</p>
                    <div className="flex items-center justify-between">
                      <span className="text-success text-sm font-medium">↗ +45%</span>
                      <Button variant="link" size="sm" className="text-primary">Explore</Button>
                    </div>
                  </div>

                  <div className="p-4 rounded-lg border border-border bg-card hover:bg-accent/5 transition-colors">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-medium text-foreground">Sustainable Finance</h4>
                      <span className="text-xs px-2 py-1 rounded-full bg-destructive/10 text-destructive">High Impact</span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">ESG investments reaching record levels globally</p>
                    <div className="flex items-center justify-between">
                      <span className="text-success text-sm font-medium">↗ +38%</span>
                      <Button variant="link" size="sm" className="text-primary">Explore</Button>
                    </div>
                  </div>

                  <div className="p-4 rounded-lg border border-border bg-card hover:bg-accent/5 transition-colors">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-medium text-foreground">Digital Currencies</h4>
                      <span className="text-xs px-2 py-1 rounded-full bg-warning/10 text-warning">Medium Impact</span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">Central banks exploring digital currency options</p>
                    <div className="flex items-center justify-between">
                      <span className="text-success text-sm font-medium">↗ +29%</span>
                      <Button variant="link" size="sm" className="text-primary">Explore</Button>
                    </div>
                  </div>

                  <div className="p-4 rounded-lg border border-border bg-card hover:bg-accent/5 transition-colors">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-medium text-foreground">Healthcare Innovation</h4>
                      <span className="text-xs px-2 py-1 rounded-full bg-destructive/10 text-destructive">High Impact</span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">Biotechnology breakthroughs accelerating development</p>
                    <div className="flex items-center justify-between">
                      <span className="text-success text-sm font-medium">↗ +34%</span>
                      <Button variant="link" size="sm" className="text-primary">Explore</Button>
                    </div>
                  </div>

                  <div className="p-4 rounded-lg border border-border bg-card hover:bg-accent/5 transition-colors">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-medium text-foreground">Remote Work Tech</h4>
                      <span className="text-xs px-2 py-1 rounded-full bg-warning/10 text-warning">Medium Impact</span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">Collaboration tools evolving for hybrid workforces</p>
                    <div className="flex items-center justify-between">
                      <span className="text-success text-sm font-medium">↗ +22%</span>
                      <Button variant="link" size="sm" className="text-primary">Explore</Button>
                    </div>
                  </div>

                  <div className="p-4 rounded-lg border border-border bg-card hover:bg-accent/5 transition-colors">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-medium text-foreground">Clean Energy</h4>
                      <span className="text-xs px-2 py-1 rounded-full bg-destructive/10 text-destructive">High Impact</span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">Renewable energy investments surging worldwide</p>
                    <div className="flex items-center justify-between">
                      <span className="text-success text-sm font-medium">↗ +41%</span>
                      <Button variant="link" size="sm" className="text-primary">Explore</Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Economic Indicators & Market Sentiment */}
            <div className="grid lg:grid-cols-2 gap-6">
              <Card>
                <CardContent className="pt-6">
                  <h3 className="text-lg font-semibold text-foreground mb-4">Economic Indicators</h3>
                  <div className="space-y-3">
                    {[
                      { label: "Global GDP Growth", value: "3.2%", positive: true },
                      { label: "Inflation Rate (Global Avg)", value: "2.8%", positive: false },
                      { label: "Unemployment Rate", value: "5.1%", positive: false },
                      { label: "Interest Rates (Avg)", value: "4.5%", positive: true },
                      { label: "Trade Volume", value: "+6.7%", positive: true },
                    ].map((indicator, i) => (
                      <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                        <span className="text-sm text-foreground">{indicator.label}</span>
                        <span className={`text-sm font-medium ${indicator.positive ? "text-success" : "text-destructive"}`}>
                          {indicator.value} {indicator.positive ? "↗" : "↘"}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <h3 className="text-lg font-semibold text-foreground mb-4">Market Sentiment by Region</h3>
                  <div className="space-y-4">
                    {[
                      { region: "North America", sentiment: "Bullish", value: 78, color: "bg-success" },
                      { region: "Europe", sentiment: "Neutral", value: 58, color: "bg-muted" },
                      { region: "Asia", sentiment: "Bullish", value: 82, color: "bg-success" },
                      { region: "Latin America", sentiment: "Neutral", value: 52, color: "bg-muted" },
                      { region: "Middle East", sentiment: "Bearish", value: 45, color: "bg-destructive" },
                    ].map((item, i) => (
                      <div key={i}>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium text-foreground">{item.region}</span>
                          <div className="flex items-center gap-2">
                            <span className={`text-sm ${
                              item.sentiment === "Bullish" ? "text-success" : 
                              item.sentiment === "Bearish" ? "text-destructive" : "text-muted-foreground"
                            }`}>
                              {item.sentiment}
                            </span>
                            <span className="text-sm text-muted-foreground">{item.value}</span>
                          </div>
                        </div>
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <div className={`h-full ${item.color}`} style={{ width: `${item.value}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
};

export default Research;
