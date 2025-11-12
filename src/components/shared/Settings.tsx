import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Label } from '../ui/label';
import { Switch } from '../ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';

export function Settings() {
  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div>
        <h1 className="text-4xl font-bold text-foreground mb-2">Settings</h1>
        <p className="text-muted-foreground">Customize your experience and preferences.</p>
      </div>

      {/* Notifications */}
      <Card className="glass-card p-8 border-accent/20">
        <h2 className="text-2xl font-bold text-foreground mb-6">Notifications</h2>
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <Label className="text-foreground font-medium">Email Notifications</Label>
              <p className="text-muted-foreground text-sm">Receive email updates about your projects</p>
            </div>
            <Switch />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <Label className="text-foreground font-medium">Push Notifications</Label>
              <p className="text-muted-foreground text-sm">Get push notifications on your device</p>
            </div>
            <Switch />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <Label className="text-foreground font-medium">SMS Notifications</Label>
              <p className="text-muted-foreground text-sm">Receive text messages for important updates</p>
            </div>
            <Switch />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <Label className="text-foreground font-medium">Marketing Emails</Label>
              <p className="text-muted-foreground text-sm">Receive promotional content and offers</p>
            </div>
            <Switch />
          </div>
        </div>
      </Card>

      {/* Preferences */}
      <Card className="glass-card p-8 border-accent/20">
        <h2 className="text-2xl font-bold text-foreground mb-6">Preferences</h2>
        <div className="space-y-6">
          <div>
            <Label className="text-foreground font-medium mb-2 block">Language</Label>
            <Select>
              <SelectTrigger className="bg-muted/50 border-border text-foreground">
                <SelectValue placeholder="Select language" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="en">English</SelectItem>
                <SelectItem value="es">Spanish</SelectItem>
                <SelectItem value="fr">French</SelectItem>
                <SelectItem value="de">German</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label className="text-foreground font-medium mb-2 block">Timezone</Label>
            <Select>
              <SelectTrigger className="bg-muted/50 border-border text-foreground">
                <SelectValue placeholder="Select timezone" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="pst">Pacific Time (PST)</SelectItem>
                <SelectItem value="mst">Mountain Time (MST)</SelectItem>
                <SelectItem value="cst">Central Time (CST)</SelectItem>
                <SelectItem value="est">Eastern Time (EST)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label className="text-foreground font-medium mb-2 block">Currency</Label>
            <Select>
              <SelectTrigger className="bg-muted/50 border-border text-foreground">
                <SelectValue placeholder="Select currency" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="usd">USD ($)</SelectItem>
                <SelectItem value="eur">EUR (€)</SelectItem>
                <SelectItem value="gbp">GBP (£)</SelectItem>
                <SelectItem value="jpy">JPY (¥)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </Card>

      {/* Privacy */}
      <Card className="glass-card p-8 border-accent/20">
        <h2 className="text-2xl font-bold text-foreground mb-6">Privacy</h2>
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <Label className="text-foreground font-medium">Profile Visibility</Label>
              <p className="text-muted-foreground text-sm">Make your profile visible to others</p>
            </div>
            <Switch defaultChecked />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <Label className="text-foreground font-medium">Show Online Status</Label>
              <p className="text-muted-foreground text-sm">Let others see when you're online</p>
            </div>
            <Switch defaultChecked />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <Label className="text-foreground font-medium">Activity Status</Label>
              <p className="text-muted-foreground text-sm">Share your activity with connections</p>
            </div>
            <Switch />
          </div>
        </div>
      </Card>

      {/* Actions */}
      <div className="flex gap-4">
        <Button className="flex-1 bg-muted text-foreground hover:bg-muted/80">
          Cancel
        </Button>
        <Button className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 glow-hover">
          Save Settings
        </Button>
      </div>
    </div>
  );
}
