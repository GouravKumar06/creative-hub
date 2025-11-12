import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Progress } from '../ui/progress';
import { BriefcaseIcon, DollarSignIcon, StarIcon, TrendingUpIcon, PlayIcon, SquareIcon } from 'lucide-react';

export function DesignerDashboardHome() {
  const stats = [
    { icon: BriefcaseIcon, label: 'Active Jobs', value: '3', color: 'text-primary' },
    { icon: DollarSignIcon, label: 'Earnings', value: '$8,450', color: 'text-success' },
    { icon: StarIcon, label: 'Rating', value: '4.9', color: 'text-warning' },
    { icon: TrendingUpIcon, label: 'Completed', value: '127', color: 'text-accent' },
  ];

  const activeJobs = [
    { id: 1, title: 'E-commerce Website', client: 'Tech Corp', progress: 75, earnings: '$3,750', deadline: '2024-02-15' },
    { id: 2, title: 'Mobile App UI', client: 'StartupXYZ', progress: 45, earnings: '$1,575', deadline: '2024-02-20' },
    { id: 3, title: 'Brand Identity', client: 'Fashion Co', progress: 90, earnings: '$1,800', deadline: '2024-02-10' },
  ];

  const recentPayments = [
    { id: 1, project: 'Landing Page Design', amount: '$1,500', date: '2024-01-28' },
    { id: 2, project: 'Logo Design', amount: '$800', date: '2024-01-25' },
    { id: 3, project: 'Social Media Kit', amount: '$600', date: '2024-01-20' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-foreground mb-2">Dashboard</h1>
          <p className="text-muted-foreground">Track your work and earnings.</p>
        </div>
        <div className="flex gap-4">
          <Button className="bg-success text-success-foreground hover:bg-success/90">
            <PlayIcon className="w-5 h-5 mr-2" strokeWidth={2} />
            Start Job
          </Button>
          <Button className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
            <SquareIcon className="w-5 h-5 mr-2" strokeWidth={2} />
            End Job
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label} className="glass-card p-6 border-accent/20">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm mb-1">{stat.label}</p>
                  <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                </div>
                <div className={`w-12 h-12 rounded-lg bg-gradient-1 flex items-center justify-center ${stat.color}`}>
                  <Icon className="w-6 h-6 text-primary-foreground" strokeWidth={2} />
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Active Jobs */}
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-6">Active Jobs</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {activeJobs.map((job) => (
            <Card key={job.id} className="glass-card p-6 border-accent/20 glow-hover">
              <h3 className="text-xl font-bold text-foreground mb-2">{job.title}</h3>
              <p className="text-muted-foreground text-sm mb-4">Client: {job.client}</p>
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-foreground">Progress</span>
                  <span className="text-accent font-medium">{job.progress}%</span>
                </div>
                <Progress value={job.progress} className="h-2" />
              </div>
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border/50">
                <div>
                  <p className="text-muted-foreground text-sm">Earnings</p>
                  <p className="text-foreground font-bold">{job.earnings}</p>
                </div>
                <div>
                  <p className="text-muted-foreground text-sm">Deadline</p>
                  <p className="text-foreground font-bold">{job.deadline}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Recent Payments */}
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-6">Recent Payments</h2>
        <Card className="glass-card border-accent/20">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border/50">
                  <th className="text-left p-4 text-muted-foreground font-medium">Project</th>
                  <th className="text-left p-4 text-muted-foreground font-medium">Amount</th>
                  <th className="text-left p-4 text-muted-foreground font-medium">Date</th>
                </tr>
              </thead>
              <tbody>
                {recentPayments.map((payment) => (
                  <tr key={payment.id} className="border-b border-border/50 hover:bg-muted/20 transition-colors">
                    <td className="p-4 text-foreground font-medium">{payment.project}</td>
                    <td className="p-4 text-foreground font-bold">{payment.amount}</td>
                    <td className="p-4 text-muted-foreground">{payment.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
}
