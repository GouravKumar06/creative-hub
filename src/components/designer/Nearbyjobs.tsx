import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { MapPinIcon, DollarSignIcon, ClockIcon } from 'lucide-react';

export function NearbyJobs() {
  const jobs = [
    { id: 1, title: 'Logo Design for Tech Startup', client: 'TechVenture Inc', budget: '$800', distance: '2.3 km', duration: '1 week', skills: ['Illustrator', 'Branding'] },
    { id: 2, title: 'Website Redesign', client: 'Local Bakery', budget: '$2,500', distance: '3.7 km', duration: '2 weeks', skills: ['Figma', 'UI/UX'] },
    { id: 3, title: 'Mobile App UI Design', client: 'Fitness App Co', budget: '$3,200', distance: '5.1 km', duration: '3 weeks', skills: ['Sketch', 'Prototyping'] },
    { id: 4, title: 'Social Media Graphics', client: 'Marketing Agency', budget: '$600', distance: '1.8 km', duration: '3 days', skills: ['Photoshop', 'Canva'] },
    { id: 5, title: 'Brand Identity Package', client: 'Fashion Boutique', budget: '$1,800', distance: '4.2 km', duration: '2 weeks', skills: ['Illustrator', 'InDesign'] },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-foreground mb-2">Nearby Jobs</h1>
        <p className="text-muted-foreground">Discover opportunities near your location.</p>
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
