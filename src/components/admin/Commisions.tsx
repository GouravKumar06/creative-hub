import { useState } from 'react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Slider } from '../ui/slider';
import { Label } from '../ui/label';
import { PercentIcon } from 'lucide-react';

export function Commissions() {
  const [designerCommission, setDesignerCommission] = useState([10]);
  const [developerCommission, setDeveloperCommission] = useState([12]);
  const [clientFee, setClientFee] = useState([5]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-foreground mb-2">Commission Settings</h1>
        <p className="text-muted-foreground">Manage platform commission rates and fees.</p>
      </div>

      {/* Commission Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="glass-card p-6 border-accent/20">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-lg bg-gradient-1 flex items-center justify-center">
              <PercentIcon className="w-5 h-5 text-primary-foreground" strokeWidth={2} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-foreground">Designer Commission</h3>
              <p className="text-muted-foreground text-sm">Platform fee from designers</p>
            </div>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label className="text-foreground">Current Rate</Label>
              <span className="text-3xl font-bold text-accent">{designerCommission[0]}%</span>
            </div>
            <Slider
              value={designerCommission}
              onValueChange={setDesignerCommission}
              max={20}
              step={1}
              className="w-full"
            />
            <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
              Update Rate
            </Button>
          </div>
        </Card>

        <Card className="glass-card p-6 border-accent/20">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-lg bg-gradient-1 flex items-center justify-center">
              <PercentIcon className="w-5 h-5 text-primary-foreground" strokeWidth={2} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-foreground">Developer Commission</h3>
              <p className="text-muted-foreground text-sm">Platform fee from developers</p>
            </div>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label className="text-foreground">Current Rate</Label>
              <span className="text-3xl font-bold text-accent">{developerCommission[0]}%</span>
            </div>
            <Slider
              value={developerCommission}
              onValueChange={setDeveloperCommission}
              max={20}
              step={1}
              className="w-full"
            />
            <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
              Update Rate
            </Button>
          </div>
        </Card>

        <Card className="glass-card p-6 border-accent/20">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-lg bg-gradient-1 flex items-center justify-center">
              <PercentIcon className="w-5 h-5 text-primary-foreground" strokeWidth={2} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-foreground">Client Service Fee</h3>
              <p className="text-muted-foreground text-sm">Additional fee for clients</p>
            </div>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label className="text-foreground">Current Rate</Label>
              <span className="text-3xl font-bold text-accent">{clientFee[0]}%</span>
            </div>
            <Slider
              value={clientFee}
              onValueChange={setClientFee}
              max={15}
              step={1}
              className="w-full"
            />
            <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
              Update Rate
            </Button>
          </div>
        </Card>
      </div>

      {/* Revenue Projection */}
      <Card className="glass-card p-8 border-accent/20">
        <h2 className="text-2xl font-bold text-foreground mb-6">Revenue Projection</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-lg bg-muted/20 border border-border/50">
            <p className="text-muted-foreground text-sm mb-2">Monthly Revenue</p>
            <p className="text-3xl font-bold text-foreground">$28,450</p>
            <p className="text-success text-sm mt-2">+12% from last month</p>
          </div>
          <div className="p-6 rounded-lg bg-muted/20 border border-border/50">
            <p className="text-muted-foreground text-sm mb-2">Total Commissions</p>
            <p className="text-3xl font-bold text-foreground">$3,214</p>
            <p className="text-success text-sm mt-2">+8% from last month</p>
          </div>
          <div className="p-6 rounded-lg bg-muted/20 border border-border/50">
            <p className="text-muted-foreground text-sm mb-2">Projected Annual</p>
            <p className="text-3xl font-bold text-foreground">$341,400</p>
            <p className="text-accent text-sm mt-2">Based on current rates</p>
          </div>
        </div>
      </Card>
    </div>
  );
}
