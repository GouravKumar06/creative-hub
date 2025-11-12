import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Progress } from '../ui/progress';
import { SearchIcon } from 'lucide-react';

export function Projects() {
  const projects = [
    { id: 1, title: 'E-commerce Website', client: 'Tech Corp', talent: 'Sarah Johnson', status: 'active', progress: 75, budget: '$5,000' },
    { id: 2, title: 'Mobile App UI', client: 'StartupXYZ', talent: 'Mike Chen', status: 'active', progress: 45, budget: '$3,500' },
    { id: 3, title: 'Brand Identity', client: 'Fashion Co', talent: 'Emma Davis', status: 'active', progress: 90, budget: '$2,000' },
    { id: 4, title: 'Landing Page', client: 'Marketing Agency', talent: 'Alex Rivera', status: 'completed', progress: 100, budget: '$1,500' },
    { id: 5, title: 'Logo Design', client: 'Local Bakery', talent: 'Jordan Lee', status: 'completed', progress: 100, budget: '$800' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-foreground mb-2">Project Management</h1>
        <p className="text-muted-foreground">Monitor all projects across the platform.</p>
      </div>

      {/* Filters */}
      <Card className="glass-card p-6 border-accent/20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="relative">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" strokeWidth={2} />
            <Input
              placeholder="SearchIcon projects..."
              className="pl-10 bg-muted/50 border-border text-foreground"
            />
          </div>
          <Select>
            <SelectTrigger className="bg-muted/50 border-border text-foreground">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
              <SelectItem value="cancelled">Cancelled</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </Card>

      {/* Projects Table */}
      <Card className="glass-card border-accent/20">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border/50">
                <th className="text-left p-4 text-muted-foreground font-medium">Project</th>
                <th className="text-left p-4 text-muted-foreground font-medium">Client</th>
                <th className="text-left p-4 text-muted-foreground font-medium">Talent</th>
                <th className="text-left p-4 text-muted-foreground font-medium">Progress</th>
                <th className="text-left p-4 text-muted-foreground font-medium">Budget</th>
                <th className="text-left p-4 text-muted-foreground font-medium">Status</th>
                <th className="text-left p-4 text-muted-foreground font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {projects.map((project) => (
                <tr key={project.id} className="border-b border-border/50 hover:bg-muted/20 transition-colors">
                  <td className="p-4 text-foreground font-medium">{project.title}</td>
                  <td className="p-4 text-foreground">{project.client}</td>
                  <td className="p-4 text-foreground">{project.talent}</td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <Progress value={project.progress} className="h-2 w-24" />
                      <span className="text-accent text-sm font-medium">{project.progress}%</span>
                    </div>
                  </td>
                  <td className="p-4 text-foreground font-bold">{project.budget}</td>
                  <td className="p-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      project.status === 'active' ? 'bg-primary/20 text-primary' : 'bg-success/20 text-success'
                    }`}>
                      {project.status}
                    </span>
                  </td>
                  <td className="p-4">
                    <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
                      View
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
