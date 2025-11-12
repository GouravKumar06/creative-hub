import { useState } from 'react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';
import { PlusIcon, ExternalLinkIcon, GithubIcon } from 'lucide-react';

export function Portfolio() {
  const [projects] = useState([
    { id: 1, title: 'E-commerce Platform', description: 'Full-stack e-commerce solution with React and Node.js', tech: ['React', 'Node.js', 'MongoDB'], github: '#', demo: '#' },
    { id: 2, title: 'Task Management App', description: 'Real-time task management with WebSocket integration', tech: ['Vue.js', 'Express', 'Socket.io'], github: '#', demo: '#' },
    { id: 3, title: 'Weather Dashboard', description: 'Weather forecast app with API integration', tech: ['React', 'TypeScript', 'OpenWeather API'], github: '#', demo: '#' },
    { id: 4, title: 'Blog CMS', description: 'Custom content management system for blogs', tech: ['Next.js', 'Prisma', 'PostgreSQL'], github: '#', demo: '#' },
  ]);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-foreground mb-2">Portfolio</h1>
          <p className="text-muted-foreground">Showcase your development projects to attract clients.</p>
        </div>
        <Button className="bg-primary text-primary-foreground hover:bg-primary/90 glow-hover">
          <PlusIcon className="w-5 h-5 mr-2" strokeWidth={2} />
          Add Project
        </Button>
      </div>

      {/* Add Project Form */}
      <Card className="glass-card p-8 border-accent/20">
        <h2 className="text-2xl font-bold text-foreground mb-6">Add New Project</h2>
        <form className="space-y-6">
          <div>
            <Label htmlFor="project-title" className="text-foreground">Project Title</Label>
            <Input
              id="project-title"
              placeholder="Enter project title"
              className="mt-2 bg-muted/50 border-border text-foreground"
            />
          </div>
          <div>
            <Label htmlFor="project-description" className="text-foreground">Description</Label>
            <Textarea
              id="project-description"
              placeholder="Describe your project..."
              rows={4}
              className="mt-2 bg-muted/50 border-border text-foreground"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="github-url" className="text-foreground">GitHub URL</Label>
              <Input
                id="github-url"
                placeholder="https://github.com/..."
                className="mt-2 bg-muted/50 border-border text-foreground"
              />
            </div>
            <div>
              <Label htmlFor="demo-url" className="text-foreground">Demo URL</Label>
              <Input
                id="demo-url"
                placeholder="https://..."
                className="mt-2 bg-muted/50 border-border text-foreground"
              />
            </div>
          </div>
          <div>
            <Label htmlFor="technologies" className="text-foreground">Technologies</Label>
            <Input
              id="technologies"
              placeholder="React, Node.js, MongoDB..."
              className="mt-2 bg-muted/50 border-border text-foreground"
            />
          </div>
          <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
            Add Project
          </Button>
        </form>
      </Card>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {projects.map((project) => (
          <Card key={project.id} className="glass-card p-6 border-accent/20 glow-hover">
            <h3 className="text-xl font-bold text-foreground mb-2">{project.title}</h3>
            <p className="text-muted-foreground text-sm mb-4">{project.description}</p>
            
            <div className="flex flex-wrap gap-2 mb-4">
              {project.tech.map((tech) => (
                <span key={tech} className="px-3 py-1 rounded-full text-xs font-medium bg-primary/20 text-primary border border-primary/30">
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex gap-3 pt-4 border-t border-border/50">
              <Button className="flex-1 bg-secondary text-secondary-foreground hover:bg-secondary/90">
                <GithubIcon className="w-4 h-4 mr-2" strokeWidth={2} />
                GitHub
              </Button>
              <Button className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90">
                <ExternalLinkIcon className="w-4 h-4 mr-2" strokeWidth={2} />
                Demo
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
