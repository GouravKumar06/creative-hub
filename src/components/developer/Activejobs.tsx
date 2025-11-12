import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Progress } from '../ui/progress';
import { ClockIcon, DollarSignIcon, GitBranchIcon } from 'lucide-react';

export function ActiveJobs() {
  const jobs = [
    { id: 1, title: 'React Dashboard', client: 'Tech Corp', progress: 65, earnings: '$4,875', totalBudget: '$7,500', deadline: '2024-02-18', commits: 127 },
    { id: 2, title: 'API Integration', client: 'StartupXYZ', progress: 80, earnings: '$3,200', totalBudget: '$4,000', deadline: '2024-02-12', commits: 89 },
    { id: 3, title: 'Mobile App Backend', client: 'App Co', progress: 40, earnings: '$2,800', totalBudget: '$7,000', deadline: '2024-02-25', commits: 56 },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-foreground mb-2">Active Jobs</h1>
        <p className="text-muted-foreground">Manage your ongoing development projects.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {jobs.map((job) => (
          <Card key={job.id} className="glass-card p-6 border-accent/20">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl font-bold text-foreground mb-1">{job.title}</h3>
                <p className="text-muted-foreground text-sm">Client: {job.client}</p>
              </div>
              <ClockIcon className="w-5 h-5 text-accent" strokeWidth={2} />
            </div>

            <div className="space-y-4 mb-4">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-foreground">Progress</span>
                  <span className="text-accent font-medium">{job.progress}%</span>
                </div>
                <Progress value={job.progress} className="h-2" />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="flex items-center gap-2">
                  <DollarSignIcon className="w-4 h-4 text-success" strokeWidth={2} />
                  <div>
                    <p className="text-muted-foreground text-xs">Earned</p>
                    <p className="text-foreground font-bold text-sm">{job.earnings}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <ClockIcon className="w-4 h-4 text-accent" strokeWidth={2} />
                  <div>
                    <p className="text-muted-foreground text-xs">Deadline</p>
                    <p className="text-foreground font-bold text-sm">{job.deadline}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <GitBranchIcon className="w-4 h-4 text-primary" strokeWidth={2} />
                  <div>
                    <p className="text-muted-foreground text-xs">Commits</p>
                    <p className="text-foreground font-bold text-sm">{job.commits}</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-border/50">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Total Budget</span>
                  <span className="text-foreground font-bold">{job.totalBudget}</span>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <Button className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90">
                Push Update
              </Button>
              <Button className="flex-1 bg-secondary text-secondary-foreground hover:bg-secondary/90">
                Contact Client
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
