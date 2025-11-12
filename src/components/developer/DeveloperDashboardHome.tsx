import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Progress } from '../ui/progress';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { BriefcaseIcon, DollarSignIcon, StarIcon, TrendingUpIcon, PlayIcon, SquareIcon, CodeIcon } from 'lucide-react';

export function DeveloperDashboardHome() {
  const stats = [
    { icon: BriefcaseIcon, label: 'Active Jobs', value: '4', color: 'text-primary' },
    { icon: DollarSignIcon, label: 'Earnings', value: '$12,350', color: 'text-success' },
    { icon: StarIcon, label: 'Rating', value: '4.8', color: 'text-warning' },
    { icon: TrendingUpIcon, label: 'Completed', value: '98', color: 'text-accent' },
  ];

  const activeJobs = [
    { id: 1, title: 'React Dashboard', client: 'Tech Corp', progress: 65, earnings: '$4,875', deadline: '2024-02-18' },
    { id: 2, title: 'API Integration', client: 'StartupXYZ', progress: 80, earnings: '$3,200', deadline: '2024-02-12' },
    { id: 3, title: 'Mobile App Backend', client: 'App Co', progress: 40, earnings: '$2,800', deadline: '2024-02-25' },
  ];

  const codeProgressData = [
    { name: 'Mon', commits: 12 },
    { name: 'Tue', commits: 19 },
    { name: 'Wed', commits: 15 },
    { name: 'Thu', commits: 22 },
    { name: 'Fri', commits: 18 },
    { name: 'Sat', commits: 8 },
    { name: 'Sun', commits: 5 },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-foreground mb-2">Dashboard</h1>
          <p className="text-muted-foreground">Track your development work and earnings.</p>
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

      {/* CodeIcon Progress Chart */}
      <Card className="glass-card p-6 border-accent/20">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-lg bg-gradient-1 flex items-center justify-center">
            <CodeIcon className="w-5 h-5 text-primary-foreground" strokeWidth={2} />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-foreground">CodeIcon Progress</h2>
            <p className="text-muted-foreground text-sm">Weekly commit activity</p>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={codeProgressData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 5%, 25%)" />
            <XAxis dataKey="name" stroke="hsl(210, 10%, 96%)" />
            <YAxis stroke="hsl(210, 10%, 96%)" />
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsla(230, 40%, 15%, 0.95)',
                border: '1px solid hsl(220, 5%, 25%)',
                borderRadius: '8px',
                color: 'hsl(210, 10%, 96%)',
              }}
            />
            <Bar dataKey="commits" fill="hsl(185, 80%, 60%)" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </Card>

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
    </div>
  );
}
