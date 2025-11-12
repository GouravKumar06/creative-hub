import { useState } from 'react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { UploadIcon, Trash2Icon } from 'lucide-react';

export function Portfolio() {
  const [portfolioItems] = useState([
    { id: 1, title: 'E-commerce Website Design', image: 'https://placehold.co/600x400', category: 'Web Design' },
    { id: 2, title: 'Mobile App UI', image: 'https://placehold.co/600x400', category: 'Mobile' },
    { id: 3, title: 'Brand Identity', image: 'https://placehold.co/600x400', category: 'Branding' },
    { id: 4, title: 'Landing Page', image: 'https://placehold.co/600x400', category: 'Web Design' },
    { id: 5, title: 'Social Media Graphics', image: 'https://placehold.co/600x400', category: 'Graphics' },
    { id: 6, title: 'Logo Design', image: 'https://placehold.co/600x400', category: 'Branding' },
  ]);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-foreground mb-2">Portfolio</h1>
          <p className="text-muted-foreground">Showcase your best work to attract clients.</p>
        </div>
        <Button className="bg-primary text-primary-foreground hover:bg-primary/90 glow-hover">
          <UploadIcon className="w-5 h-5 mr-2" strokeWidth={2} />
          UploadIcon Work
        </Button>
      </div>

      {/* UploadIcon Section */}
      <Card className="glass-card p-8 border-accent/20 border-dashed">
        <div className="text-center">
          <UploadIcon className="w-12 h-12 text-accent mx-auto mb-4" strokeWidth={2} />
          <h3 className="text-xl font-bold text-foreground mb-2">Drag & Drop Files</h3>
          <p className="text-muted-foreground mb-4">or click to browse</p>
          <Button className="bg-secondary text-secondary-foreground hover:bg-secondary/90">
            Choose Files
          </Button>
        </div>
      </Card>

      {/* Portfolio Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {portfolioItems.map((item) => (
          <Card key={item.id} className="glass-card overflow-hidden border-accent/20 glow-hover group">
            <div className="relative aspect-video overflow-hidden">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <Button
                  size="icon"
                  className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                >
                  <Trash2Icon className="w-5 h-5" strokeWidth={2} />
                </Button>
              </div>
            </div>
            <div className="p-4">
              <Input
                defaultValue={item.title}
                className="bg-transparent border-none text-foreground font-bold text-lg p-0 mb-2"
              />
              <span className="px-3 py-1 rounded-full text-xs font-medium bg-primary/20 text-primary border border-primary/30">
                {item.category}
              </span>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
