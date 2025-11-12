import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';

export function PostJob() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-foreground mb-2">Post a New Job</h1>
        <p className="text-muted-foreground">Fill in the details to find the perfect talent for your project.</p>
      </div>

      <Card className="glass-card p-8 border-accent/20">
        <form className="space-y-6">
          <div>
            <Label htmlFor="job-title" className="text-foreground">Job Title</Label>
            <Input
              id="job-title"
              placeholder="e.g., UI/UX Designer for E-commerce App"
              className="mt-2 bg-muted/50 border-border text-foreground"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="category" className="text-foreground">Category</Label>
              <Select>
                <SelectTrigger className="mt-2 bg-muted/50 border-border text-foreground">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="design">Design</SelectItem>
                  <SelectItem value="development">Development</SelectItem>
                  <SelectItem value="both">Design & Development</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="budget" className="text-foreground">Budget</Label>
              <Input
                id="budget"
                placeholder="$0.00"
                className="mt-2 bg-muted/50 border-border text-foreground"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="duration" className="text-foreground">Duration</Label>
              <Select>
                <SelectTrigger className="mt-2 bg-muted/50 border-border text-foreground">
                  <SelectValue placeholder="Select duration" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1-week">1 Week</SelectItem>
                  <SelectItem value="2-weeks">2 Weeks</SelectItem>
                  <SelectItem value="1-month">1 Month</SelectItem>
                  <SelectItem value="3-months">3 Months</SelectItem>
                  <SelectItem value="6-months">6+ Months</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="experience" className="text-foreground">Experience Level</Label>
              <Select>
                <SelectTrigger className="mt-2 bg-muted/50 border-border text-foreground">
                  <SelectValue placeholder="Select level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="entry">Entry Level</SelectItem>
                  <SelectItem value="intermediate">Intermediate</SelectItem>
                  <SelectItem value="expert">Expert</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <Label htmlFor="description" className="text-foreground">Job Description</Label>
            <Textarea
              id="description"
              placeholder="Describe the project requirements, deliverables, and any specific skills needed..."
              rows={6}
              className="mt-2 bg-muted/50 border-border text-foreground"
            />
          </div>

          <div>
            <Label htmlFor="skills" className="text-foreground">Required Skills</Label>
            <Input
              id="skills"
              placeholder="e.g., Figma, Adobe XD, React, TypeScript"
              className="mt-2 bg-muted/50 border-border text-foreground"
            />
          </div>

          <div className="flex gap-4 pt-6">
            <Button
              type="button"
              className="flex-1 bg-muted text-foreground hover:bg-muted/80"
            >
              Save as Draft
            </Button>
            <Button
              type="submit"
              className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 glow-hover"
            >
              Post Job
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
