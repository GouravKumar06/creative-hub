import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';
import { Avatar } from '../ui/avatar';
import { CameraIcon } from 'lucide-react';

export function Profile() {
  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div>
        <h1 className="text-4xl font-bold text-foreground mb-2">Profile</h1>
        <p className="text-muted-foreground">Manage your account settings and preferences.</p>
      </div>

      {/* Profile Picture */}
      <Card className="glass-card p-8 border-accent/20">
        <div className="flex items-center gap-6">
          <div className="relative">
            <Avatar className="w-24 h-24 bg-gradient-1 flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-3xl">JD</span>
            </Avatar>
            <button className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center hover:bg-primary/90 transition-colors">
              <CameraIcon className="w-4 h-4" strokeWidth={2} />
            </button>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-1">John Doe</h2>
            <p className="text-muted-foreground">john.doe@example.com</p>
          </div>
        </div>
      </Card>

      {/* Personal Information */}
      <Card className="glass-card p-8 border-accent/20">
        <h2 className="text-2xl font-bold text-foreground mb-6">Personal Information</h2>
        <form className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="first-name" className="text-foreground">First Name</Label>
              <Input
                id="first-name"
                defaultValue="John"
                className="mt-2 bg-muted/50 border-border text-foreground"
              />
            </div>
            <div>
              <Label htmlFor="last-name" className="text-foreground">Last Name</Label>
              <Input
                id="last-name"
                defaultValue="Doe"
                className="mt-2 bg-muted/50 border-border text-foreground"
              />
            </div>
          </div>

          <div>
            <Label htmlFor="email" className="text-foreground">Email</Label>
            <Input
              id="email"
              type="email"
              defaultValue="john.doe@example.com"
              className="mt-2 bg-muted/50 border-border text-foreground"
            />
          </div>

          <div>
            <Label htmlFor="phone" className="text-foreground">Phone</Label>
            <Input
              id="phone"
              defaultValue="+1 (555) 123-4567"
              className="mt-2 bg-muted/50 border-border text-foreground"
            />
          </div>

          <div>
            <Label htmlFor="bio" className="text-foreground">Bio</Label>
            <Textarea
              id="bio"
              placeholder="Tell us about yourself..."
              rows={4}
              className="mt-2 bg-muted/50 border-border text-foreground"
            />
          </div>

          <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 glow-hover">
            Save Changes
          </Button>
        </form>
      </Card>

      {/* Security */}
      <Card className="glass-card p-8 border-accent/20">
        <h2 className="text-2xl font-bold text-foreground mb-6">Security</h2>
        <form className="space-y-6">
          <div>
            <Label htmlFor="current-password" className="text-foreground">Current Password</Label>
            <Input
              id="current-password"
              type="password"
              className="mt-2 bg-muted/50 border-border text-foreground"
            />
          </div>

          <div>
            <Label htmlFor="new-password" className="text-foreground">New Password</Label>
            <Input
              id="new-password"
              type="password"
              className="mt-2 bg-muted/50 border-border text-foreground"
            />
          </div>

          <div>
            <Label htmlFor="confirm-password" className="text-foreground">Confirm New Password</Label>
            <Input
              id="confirm-password"
              type="password"
              className="mt-2 bg-muted/50 border-border text-foreground"
            />
          </div>

          <Button className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90">
            Update Password
          </Button>
        </form>
      </Card>
    </div>
  );
}
