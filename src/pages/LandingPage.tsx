import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { NavigationMenu, NavigationMenuList, NavigationMenuItem, NavigationMenuLink } from '../components/ui/navigation-menu';
import { PaletteIcon, CodeIcon, UsersIcon, ArrowRightIcon, MailIcon, PhoneIcon, MapPinIcon } from 'lucide-react';

export function LandingPage() {
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Navbar */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'glass-navbar' : 'bg-transparent'}`}>
        <div className="container mx-auto px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-lg bg-gradient-1 flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-xl">C</span>
              </div>
              <span className="text-2xl font-bold text-foreground">CreativeHub</span>
            </div>
            
            <NavigationMenu className="hidden md:block">
              <NavigationMenuList className="flex gap-8">
                <NavigationMenuItem>
                  <NavigationMenuLink
                    onClick={() => scrollToSection('services')}
                    className="text-accent cursor-pointer hover:text-accent/80 transition-colors font-medium"
                  >
                    Services
                  </NavigationMenuLink>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuLink
                    onClick={() => scrollToSection('pricing')}
                    className="text-accent cursor-pointer hover:text-accent/80 transition-colors font-medium"
                  >
                    Pricing
                  </NavigationMenuLink>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuLink
                    onClick={() => scrollToSection('contact')}
                    className="text-accent cursor-pointer hover:text-accent/80 transition-colors font-medium"
                  >
                    Contact
                  </NavigationMenuLink>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>

            <Button
              onClick={() => navigate('/auth')}
              className="bg-primary text-primary-foreground hover:bg-primary/90 glow-hover"
            >
              Login
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-32 pb-24 px-8">
        <div className="absolute inset-0 z-0">
          <img
            src="https://c.animaapp.com/mhvyv6fqgTUjK4/img/ai_1.png"
            alt="dark gradient abstract background"
            className="w-full h-full object-cover opacity-50"
            loading="eager"
          />
        </div>
        
        <div className="container mx-auto relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Card className="glass-card p-12 border-accent/20">
              <h1 className="text-5xl md:text-7xl font-bold mb-8 text-foreground">
                Where Design Meets Innovation
              </h1>
              <p className="text-xl md:text-2xl mb-12 text-muted-foreground">
                Hire talented Designers & Developers instantly.
              </p>
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <Button
                  onClick={() => navigate('/auth')}
                  className="bg-primary text-primary-foreground hover:bg-primary/90 glow-hover text-lg px-8 py-6"
                >
                  Hire Now
                  <ArrowRightIcon className="ml-2 w-5 h-5" strokeWidth={2} />
                </Button>
                <Button
                  onClick={() => navigate('/auth')}
                  className="bg-secondary text-secondary-foreground hover:bg-secondary/90 glow-hover text-lg px-8 py-6"
                >
                  Join as Designer/Developer
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-32 px-8 bg-gradient-2">
        <div className="container mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-foreground">
            Our Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="glass-card p-8 glow-hover cursor-pointer border-accent/20">
              <div className="w-16 h-16 rounded-lg bg-gradient-1 flex items-center justify-center mb-6">
                <PaletteIcon className="w-8 h-8 text-primary-foreground" strokeWidth={2} />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-foreground">Hire Designers</h3>
              <p className="text-muted-foreground">
                Connect with talented designers who bring your vision to life with stunning visuals and user experiences.
              </p>
            </Card>

            <Card className="glass-card p-8 glow-hover cursor-pointer border-accent/20">
              <div className="w-16 h-16 rounded-lg bg-gradient-1 flex items-center justify-center mb-6">
                <CodeIcon className="w-8 h-8 text-primary-foreground" strokeWidth={2} />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-foreground">Hire Developers</h3>
              <p className="text-muted-foreground">
                Access skilled developers who transform ideas into robust, scalable applications with cutting-edge technology.
              </p>
            </Card>

            <Card className="glass-card p-8 glow-hover cursor-pointer border-accent/20">
              <div className="w-16 h-16 rounded-lg bg-gradient-1 flex items-center justify-center mb-6">
                <UsersIcon className="w-8 h-8 text-primary-foreground" strokeWidth={2} />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-foreground">Creative Teams</h3>
              <p className="text-muted-foreground">
                Build complete teams of designers and developers working seamlessly together on your projects.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-32 px-8">
        <div className="container mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-foreground">
            Pricing Plans
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Card className="glass-card p-8 border-accent/20 glow-hover">
              <h3 className="text-2xl font-bold mb-4 text-foreground">Basic</h3>
              <div className="mb-6">
                <span className="text-5xl font-bold text-accent">$99</span>
                <span className="text-muted-foreground">/month</span>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-2 text-foreground">
                  <div className="w-2 h-2 rounded-full bg-accent"></div>
                  Up to 3 active projects
                </li>
                <li className="flex items-center gap-2 text-foreground">
                  <div className="w-2 h-2 rounded-full bg-accent"></div>
                  AI matching
                </li>
                <li className="flex items-center gap-2 text-foreground">
                  <div className="w-2 h-2 rounded-full bg-accent"></div>
                  Basic support
                </li>
              </ul>
              <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                Get Started
              </Button>
            </Card>

            <Card className="glass-card p-8 border-accent glow-hover relative">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-1 text-primary-foreground px-4 py-1 rounded-full text-sm font-medium">
                Popular
              </div>
              <h3 className="text-2xl font-bold mb-4 text-foreground">Pro</h3>
              <div className="mb-6">
                <span className="text-5xl font-bold text-accent">$299</span>
                <span className="text-muted-foreground">/month</span>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-2 text-foreground">
                  <div className="w-2 h-2 rounded-full bg-accent"></div>
                  Unlimited projects
                </li>
                <li className="flex items-center gap-2 text-foreground">
                  <div className="w-2 h-2 rounded-full bg-accent"></div>
                  Priority AI matching
                </li>
                <li className="flex items-center gap-2 text-foreground">
                  <div className="w-2 h-2 rounded-full bg-accent"></div>
                  Priority support
                </li>
                <li className="flex items-center gap-2 text-foreground">
                  <div className="w-2 h-2 rounded-full bg-accent"></div>
                  Team collaboration
                </li>
              </ul>
              <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                Get Started
              </Button>
            </Card>

            <Card className="glass-card p-8 border-accent/20 glow-hover">
              <h3 className="text-2xl font-bold mb-4 text-foreground">Enterprise</h3>
              <div className="mb-6">
                <span className="text-5xl font-bold text-accent">Custom</span>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-2 text-foreground">
                  <div className="w-2 h-2 rounded-full bg-accent"></div>
                  Unlimited everything
                </li>
                <li className="flex items-center gap-2 text-foreground">
                  <div className="w-2 h-2 rounded-full bg-accent"></div>
                  Dedicated account manager
                </li>
                <li className="flex items-center gap-2 text-foreground">
                  <div className="w-2 h-2 rounded-full bg-accent"></div>
                  24/7 support
                </li>
                <li className="flex items-center gap-2 text-foreground">
                  <div className="w-2 h-2 rounded-full bg-accent"></div>
                  Custom integrations
                </li>
              </ul>
              <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                Contact Sales
              </Button>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 px-8 bg-gradient-2">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-foreground">
            Get In Touch
          </h2>
          <Card className="glass-card p-8 md:p-12 border-accent/20">
            <form className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2 text-foreground">
                  Name
                </label>
                <Input
                  id="name"
                  placeholder="Your name"
                  className="bg-muted/50 border-border text-foreground"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2 text-foreground">
                  Email
                </label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your..email.com"
                  className="bg-muted/50 border-border text-foreground"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2 text-foreground">
                  Message
                </label>
                <Textarea
                  id="message"
                  placeholder="Tell us about your project..."
                  rows={6}
                  className="bg-muted/50 border-border text-foreground"
                />
              </div>
              <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 glow-hover text-lg py-6">
                Send Message
              </Button>
            </form>

            <div className="mt-12 pt-12 border-t border-border/50">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="flex items-center gap-3">
                  <MailIcon className="w-6 h-6 text-accent" strokeWidth={2} />
                  <span className="text-foreground">contact..creativehub.com</span>
                </div>
                <div className="flex items-center gap-3">
                  <PhoneIcon className="w-6 h-6 text-accent" strokeWidth={2} />
                  <span className="text-foreground">+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPinIcon className="w-6 h-6 text-accent" strokeWidth={2} />
                  <span className="text-foreground">San Francisco, CA</span>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-8 border-t border-accent/20">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-1 flex items-center justify-center">
                <span className="text-primary-foreground font-bold">C</span>
              </div>
              <span className="text-xl font-bold text-foreground">CreativeHub</span>
            </div>
            <p className="text-muted-foreground text-center">
              © 2024 CreativeHub. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-accent hover:text-accent/80 transition-colors">
                Privacy
              </a>
              <a href="#" className="text-accent hover:text-accent/80 transition-colors">
                Terms
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
