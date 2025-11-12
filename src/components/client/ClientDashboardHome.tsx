import { useState } from 'react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Progress } from '../ui/progress';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';
import { BriefcaseIcon, DollarSignIcon, UsersIcon, StarIcon, PlusIcon } from 'lucide-react';

export function ClientDashboardHome() {
  const [bookModalOpen, setBookModalOpen] = useState(false);

  const stats = [
    { icon: BriefcaseIcon, label: 'Active Projects', value: '8', color: 'text-primary' },
    { icon: DollarSignIcon, label: 'Total Spent', value: '$24,500', color: 'text-success' },
    { icon: UsersIcon, label: 'Hired Talents', value: '15', color: 'text-accent' },
    { icon: StarIcon, label: 'Avg Rating', value: '4.8', color: 'text-warning' },
  ];

  const activeProjects = [
    { id: 1, name: 'E-commerce Website', designer: 'Sarah Johnson', progress: 75, budget: '$5,000' },
    { id: 2, name: 'Mobile App UI', designer: 'Mike Chen', progress: 45, budget: '$3,500' },
    { id: 3, name: 'Brand Identity', designer: 'Emma Davis', progress: 90, budget: '$2,000' },
  ];

  const aiMatches = [
    { id: 1, name: 'Alex Rivera', role: 'UI/UX Designer', rating: 4.9, projects: 127, rate: '$85/hr' },
    { id: 2, name: 'Jordan Lee', role: 'Full Stack Developer', rating: 4.8, projects: 98, rate: '$95/hr' },
    { id: 3, name: 'Taylor Smith', role: 'Graphic Designer', rating: 4.7, projects: 156, rate: '$70/hr' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-foreground mb-2">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back! Here's your project overview.</p>
        </div>
        <Dialog open={bookModalOpen} onOpenChange={setBookModalOpen}>
          <DialogTrigger asChild>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 glow-hover">
              <PlusIcon className="w-5 h-5 mr-2" strokeWidth={2} />
              Book Now
            </Button>
          </DialogTrigger>
          <DialogContent className="glass-card border-accent/20 max-w-2xl">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold text-foreground">Book a New Project</DialogTitle>
            </DialogHeader>
            <form className="space-y-6 mt-6">
              <div>
                <Label htmlFor="project-title" className="text-foreground">Project Title</Label>
                <Input
                  id="project-title"
                  placeholder="Enter project title"
                  className="mt-2 bg-muted/50 border-border text-foreground"
                />
              </div>
              <div>
                <Label htmlFor="project-type" className="text-foreground">Project Type</Label>
                <Input
                  id="project-type"
                  placeholder="e.g., Web Design, Mobile App"
                  className="mt-2 bg-muted/50 border-border text-foreground"
                />
              </div>
              <div>
                <Label htmlFor="budget" className="text-foreground">Budget</Label>
                <Input
                  id="budget"
                  placeholder="$0.00"
                  className="mt-2 bg-muted/50 border-border text-foreground"
                />
              </div>
              <div>
                <Label htmlFor="description" className="text-foreground">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Describe your project requirements..."
                  rows={4}
                  className="mt-2 bg-muted/50 border-border text-foreground"
                />
              </div>
              <div className="flex gap-4">
                <Button
                  type="button"
                  onClick={() => setBookModalOpen(false)}
                  className="flex-1 bg-muted text-foreground hover:bg-muted/80"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  Submit
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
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

      {/* Active Projects */}
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-6">Active Projects</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {activeProjects.map((project) => (
            <Card key={project.id} className="glass-card p-6 border-accent/20 glow-hover">
              <h3 className="text-xl font-bold text-foreground mb-2">{project.name}</h3>
              <p className="text-muted-foreground text-sm mb-4">Designer: {project.designer}</p>
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-foreground">Progress</span>
                  <span className="text-accent font-medium">{project.progress}%</span>
                </div>
                <Progress value={project.progress} className="h-2" />
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-border/50">
                <span className="text-muted-foreground text-sm">Budget</span>
                <span className="text-foreground font-bold">{project.budget}</span>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* AI Match Results */}
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-6">AI Match Results</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {aiMatches.map((match) => (
            <Card key={match.id} className="glass-card p-6 border-accent/20 glow-hover">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-1">{match.name}</h3>
                  <p className="text-accent text-sm">{match.role}</p>
                </div>
                <div className="flex items-center gap-1">
                  <StarIcon className="w-4 h-4 text-warning fill-warning" strokeWidth={2} />
                  <span className="text-foreground font-medium">{match.rating}</span>
                </div>
              </div>
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Projects</span>
                  <span className="text-foreground">{match.projects}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Rate</span>
                  <span className="text-foreground font-medium">{match.rate}</span>
                </div>
              </div>
              <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                View Profile
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
