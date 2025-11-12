import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { DownloadIcon, FileTextIcon, CalendarIcon } from 'lucide-react';

export function Reports() {
  const reports = [
    { id: 1, title: 'Monthly Revenue Report', date: '2024-01-31', type: 'Financial', size: '2.4 MB' },
    { id: 2, title: 'User Activity Report', date: '2024-01-31', type: 'Analytics', size: '1.8 MB' },
    { id: 3, title: 'Project Completion Report', date: '2024-01-31', type: 'Operations', size: '3.1 MB' },
    { id: 4, title: 'Commission Summary', date: '2024-01-31', type: 'Financial', size: '1.2 MB' },
    { id: 5, title: 'User Registration Report', date: '2024-01-31', type: 'Analytics', size: '0.9 MB' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-foreground mb-2">Reports</h1>
        <p className="text-muted-foreground">Generate and download platform reports.</p>
      </div>

      {/* Generate Report */}
      <Card className="glass-card p-8 border-accent/20">
        <h2 className="text-2xl font-bold text-foreground mb-6">Generate New Report</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Select>
            <SelectTrigger className="bg-muted/50 border-border text-foreground">
              <SelectValue placeholder="Report Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="financial">Financial</SelectItem>
              <SelectItem value="analytics">Analytics</SelectItem>
              <SelectItem value="operations">Operations</SelectItem>
              <SelectItem value="users">Users</SelectItem>
            </SelectContent>
          </Select>

          <Select>
            <SelectTrigger className="bg-muted/50 border-border text-foreground">
              <SelectValue placeholder="Time Period" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="today">Today</SelectItem>
              <SelectItem value="week">This Week</SelectItem>
              <SelectItem value="month">This Month</SelectItem>
              <SelectItem value="quarter">This Quarter</SelectItem>
              <SelectItem value="year">This Year</SelectItem>
            </SelectContent>
          </Select>

          <Button className="bg-primary text-primary-foreground hover:bg-primary/90 glow-hover">
            <FileTextIcon className="w-5 h-5 mr-2" strokeWidth={2} />
            Generate Report
          </Button>
        </div>
      </Card>

      {/* Recent Reports */}
      <Card className="glass-card border-accent/20">
        <div className="p-6 border-b border-border/50">
          <h2 className="text-2xl font-bold text-foreground">Recent Reports</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border/50">
                <th className="text-left p-4 text-muted-foreground font-medium">Report Title</th>
                <th className="text-left p-4 text-muted-foreground font-medium">Type</th>
                <th className="text-left p-4 text-muted-foreground font-medium">Date</th>
                <th className="text-left p-4 text-muted-foreground font-medium">Size</th>
                <th className="text-left p-4 text-muted-foreground font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {reports.map((report) => (
                <tr key={report.id} className="border-b border-border/50 hover:bg-muted/20 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <FileTextIcon className="w-5 h-5 text-accent" strokeWidth={2} />
                      <span className="text-foreground font-medium">{report.title}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-primary/20 text-primary border border-primary/30">
                      {report.type}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <CalendarIcon className="w-4 h-4" strokeWidth={2} />
                      <span>{report.date}</span>
                    </div>
                  </td>
                  <td className="p-4 text-muted-foreground">{report.size}</td>
                  <td className="p-4">
                    <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
                      <DownloadIcon className="w-4 h-4 mr-2" strokeWidth={2} />
                      DownloadIcon
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
