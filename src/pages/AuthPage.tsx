import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Label } from '../components/ui/label';

export function AuthPage() {
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState<string>('');

  const handleLogin = (role: string) => {
    setSelectedRole(role);
    setTimeout(() => {
      navigate(`/${role}/dashboard`);
    }, 500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-8 py-12 relative">
      <div className="absolute inset-0 z-0">
        <img
          src="https://c.animaapp.com/mhvyv6fqgTUjK4/img/ai_1.png"
          alt="dark gradient abstract background"
          className="w-full h-full object-cover opacity-30"
          loading="lazy"
        />
      </div>

      <Card className="glass-card p-8 md:p-12 w-full max-w-md relative z-10 border-accent/20">
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-lg bg-gradient-1 flex items-center justify-center mx-auto mb-4">
            <span className="text-primary-foreground font-bold text-2xl">C</span>
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Welcome to CreativeHub</h1>
          <p className="text-muted-foreground">Sign in to continue</p>
        </div>

        <Tabs defaultValue="login" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-8">
            <TabsTrigger value="login">Login</TabsTrigger>
            <TabsTrigger value="register">Register</TabsTrigger>
          </TabsList>

          <TabsContent value="login">
            <form className="space-y-6">
              <div>
                <Label htmlFor="email" className="text-foreground">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your..email.com"
                  className="mt-2 bg-muted/50 border-border text-foreground"
                />
              </div>
              <div>
                <Label htmlFor="password" className="text-foreground">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  className="mt-2 bg-muted/50 border-border text-foreground"
                />
              </div>

              <div className="space-y-3">
                <p className="text-sm text-muted-foreground text-center">Select your role:</p>
                <div className="grid grid-cols-2 gap-3">
                  <Button
                    type="button"
                    onClick={() => handleLogin('client')}
                    className="bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    Client
                  </Button>
                  <Button
                    type="button"
                    onClick={() => handleLogin('designer')}
                    className="bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    Designer
                  </Button>
                  <Button
                    type="button"
                    onClick={() => handleLogin('developer')}
                    className="bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    Developer
                  </Button>
                  <Button
                    type="button"
                    onClick={() => handleLogin('admin')}
                    className="bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    Admin
                  </Button>
                </div>
              </div>
            </form>
          </TabsContent>

          <TabsContent value="register">
            <form className="space-y-6">
              <div>
                <Label htmlFor="reg-name" className="text-foreground">Full Name</Label>
                <Input
                  id="reg-name"
                  placeholder="John Doe"
                  className="mt-2 bg-muted/50 border-border text-foreground"
                />
              </div>
              <div>
                <Label htmlFor="reg-email" className="text-foreground">Email</Label>
                <Input
                  id="reg-email"
                  type="email"
                  placeholder="your..email.com"
                  className="mt-2 bg-muted/50 border-border text-foreground"
                />
              </div>
              <div>
                <Label htmlFor="reg-password" className="text-foreground">Password</Label>
                <Input
                  id="reg-password"
                  type="password"
                  placeholder="••••••••"
                  className="mt-2 bg-muted/50 border-border text-foreground"
                />
              </div>

              <div className="space-y-3">
                <p className="text-sm text-muted-foreground text-center">Register as:</p>
                <div className="grid grid-cols-2 gap-3">
                  <Button
                    type="button"
                    onClick={() => handleLogin('client')}
                    className="bg-secondary text-secondary-foreground hover:bg-secondary/90"
                  >
                    Client
                  </Button>
                  <Button
                    type="button"
                    onClick={() => handleLogin('designer')}
                    className="bg-secondary text-secondary-foreground hover:bg-secondary/90"
                  >
                    Designer
                  </Button>
                  <Button
                    type="button"
                    onClick={() => handleLogin('developer')}
                    className="bg-secondary text-secondary-foreground hover:bg-secondary/90"
                  >
                    Developer
                  </Button>
                </div>
              </div>
            </form>
          </TabsContent>
        </Tabs>
      </Card>
    </div>
  );
}
