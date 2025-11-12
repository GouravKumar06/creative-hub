import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Progress } from '../ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { ClockIcon, CheckCircleIcon, XCircleIcon } from 'lucide-react';

export function Projects() {
  const projects = {
    active: [
      { id: 1, name: 'E-commerce Website', talent: 'Sarah Johnson', progress: 75, budget: '$5,000', deadline: '2024-02-15' },
      { id: 2, name: 'Mobile App UI', talent: 'Mike Chen', progress: 45, budget: '$3,500', deadline: '2024-02-20' },
      { id: 3, name: 'Brand Identity', talent: 'Emma Davis', progress: 90, budget: '$2,000', deadline: '2024-02-10' },
    ],
    completed: [
      { id: 4, name: 'Landing Page Design', talent: 'Alex Rivera', completedDate: '2024-01-15', budget: '$1,500' },
      { id: 5, name: 'Logo Design', talent: 'Jordan Lee', completedDate: '2024-01-10', budget: '$800' },
    ],
    cancelled: [
      { id: 6, name: 'Social Media Graphics', talent: 'Taylor Smith', cancelledDate: '2024-01-05', budget: '$600' },
    ],
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-foreground mb-2">Projects</h1>
        <p className="text-muted-foreground">Manage and track all your projects in one place.</p>
      </div>

      <Tabs defaultValue="active" className="w-full">
        <TabsList className="grid w-full max-w-md grid-cols-3">
          <TabsTrigger value="active">Active</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
          <TabsTrigger value="cancelled">Cancelled</TabsTrigger>
        </TabsList>

        <TabsContent value="active" className="mt-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {projects.active.map((project) => (
              <Card key={project.id} className="glass-card p-6 border-accent/20">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-1">{project.name}</h3>
                    <p className="text-muted-foreground text-sm">Talent: {project.talent}</p>
                  </div>
                  <ClockIcon className="w-5 h-5 text-accent" strokeWidth={2} />
                </div>

                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-foreground">Progress</span>
                      <span className="text-accent font-medium">{project.progress}%</span>
                    </div>
                    <Progress value={project.progress} className="h-2" />
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border/50">
                    <div>
                      <p className="text-muted-foreground text-sm">Budget</p>
                      <p className="text-foreground font-bold">{project.budget}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground text-sm">Deadline</p>
                      <p className="text-foreground font-bold">{project.deadline}</p>
                    </div>
                  </div>

                  <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                    View Details
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="completed" className="mt-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {projects.completed.map((project) => (
              <Card key={project.id} className="glass-card p-6 border-success/20">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-1">{project.name}</h3>
                    <p className="text-muted-foreground text-sm">Talent: {project.talent}</p>
                  </div>
                  <CheckCircleIcon className="w-5 h-5 text-success" strokeWidth={2} />
                </div>

                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border/50">
                    <div>
                      <p className="text-muted-foreground text-sm">Budget</p>
                      <p className="text-foreground font-bold">{project.budget}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground text-sm">Completed</p>
                      <p className="text-foreground font-bold">{project.completedDate}</p>
                    </div>
                  </div>

                  <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                    View Details
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="cancelled" className="mt-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {projects.cancelled.map((project) => (
              <Card key={project.id} className="glass-card p-6 border-destructive/20">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-1">{project.name}</h3>
                    <p className="text-muted-foreground text-sm">Talent: {project.talent}</p>
                  </div>
                  <XCircleIcon className="w-5 h-5 text-destructive" strokeWidth={2} />
                </div>

                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border/50">
                    <div>
                      <p className="text-muted-foreground text-sm">Budget</p>
                      <p className="text-foreground font-bold">{project.budget}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground text-sm">Cancelled</p>
                      <p className="text-foreground font-bold">{project.cancelledDate}</p>
                    </div>
                  </div>

                  <Button className="w-full bg-muted text-foreground hover:bg-muted/80">
                    View Details
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
