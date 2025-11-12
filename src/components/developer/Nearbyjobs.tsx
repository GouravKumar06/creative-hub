import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { MapPinIcon, DollarSignIcon, ClockIcon } from 'lucide-react';

export function NearbyJobs() {
  const jobs = [
    { id: 1, title: 'React Dashboard Development', client: 'Tech Startup', budget: '$3,500', distance: '1.9 km', duration: '3 weeks', skills: ['React', 'TypeScript', 'TailwindCSS'] },
    { id: 2, title: 'API Integration', client: 'E-commerce Co', budget: '$2,200', distance: '3.2 km', duration: '2 weeks', skills: ['Node.js', 'Express', 'MongoDB'] },
    { id: 3, title: 'Mobile App Backend', client: 'Fitness App', budget: '$4,800', distance: '4.7 km', duration: '1 month', skills: ['Python', 'Django', 'PostgreSQL'] },
    { id: 4, title: 'WordPress Plugin Development', client: 'Marketing Agency', budget: '$1,500', distance: '2.5 km', duration: '1 week', skills: ['PHP', 'WordPress', 'JavaScript'] },
    { id: 5, title: 'Full Stack Web App', client: 'SaaS Company', budget: '$6,000', distance: '5.8 km', duration: '6 weeks', skills: ['Vue.js', 'Laravel', 'MySQL'] },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-foreground mb-2">Nearby Jobs</h1>
        <p className="text-muted-foreground">Discover development opportunities near your location.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {jobs.map((job) => (
          <Card key={job.id} className="glass-card p-6 border-accent/20 glow-hover">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl font-bold text-foreground mb-1">{job.title}</h3>
                <p className="text-muted-foreground text-sm">{job.client}</p>
              </div>
              <div className="flex items-center gap-1 text-accent">
                <MapPinIcon className="w-4 h-4" strokeWidth={2} />
                <span className="text-sm font-medium">{job.distance}</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
              {job.skills.map((skill) => (
                <span key={skill} className="px-3 py-1 rounded-full text-xs font-medium bg-primary/20 text-primary border border-primary/30">
                  {skill}
                </span>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4 pb-4 border-b border-border/50">
              <div className="flex items-center gap-2">
                <DollarSignIcon className="w-4 h-4 text-success" strokeWidth={2} />
                <div>
                  <p className="text-muted-foreground text-xs">Budget</p>
                  <p className="text-foreground font-bold">{job.budget}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <ClockIcon className="w-4 h-4 text-accent" strokeWidth={2} />
                <div>
                  <p className="text-muted-foreground text-xs">Duration</p>
                  <p className="text-foreground font-bold">{job.duration}</p>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <Button className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90">
                Apply Now
              </Button>
              <Button className="flex-1 bg-secondary text-secondary-foreground hover:bg-secondary/90">
                View Details
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
