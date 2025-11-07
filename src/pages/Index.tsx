import { Link } from "react-router-dom";
import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Heart,
  Music,
  Palette,
  Smile,
  Users,
  Wind,
  Bot,
} from "lucide-react";

const Index = () => {
  const features = [
    {
      icon: Smile,
      title: "Mood Tracking",
      description:
        "Track your daily emotions and discover patterns in your mental wellness journey.",
      link: "/mood",
      color: "text-primary",
    },
    {
      icon: Wind,
      title: "Breathing Exercises",
      description:
        "Guided breathing techniques to help you relax and find your calm.",
      link: "/breathing",
      color: "text-secondary",
    },
    {
      icon: Palette,
      title: "Art & Games",
      description:
        "Express yourself through creative drawing and calming mini-games.",
      link: "/games",
      color: "text-accent",
    },
    {
      icon: Music,
      title: "Soothing Music",
      description:
        "Curated ambient sounds and music to help you relax and focus.",
      link: "/music",
      color: "text-primary",
    },
    {
      icon: Users,
      title: "Connect",
      description:
        "Share your journey and stay connected with your loved ones.",
      link: "/connect",
      color: "text-secondary",
    },
    {
      icon: Bot,
      title: "AI Therapist",
      description:
        "Talk to Serenity’s AI Therapist for guidance, motivation, or calming conversations.",
      link: "/aitherapist",
      color: "text-accent",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background">
      <Navigation />

      <main className="container mx-auto px-4 pt-24 pb-16">
        {/* 🌸 Hero Section */}
        <section className="text-center mb-16 animate-fade-in">
          <div className="inline-flex items-center justify-center w-20 h-20 mb-6 rounded-full bg-primary/10">
            <Heart className="w-10 h-10 text-primary" fill="currentColor" />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            Welcome to Serenity
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            Your personal sanctuary for mental wellness. Track your mood,
            practice mindfulness, and find peace in your daily routine.
          </p>
          <div className="flex gap-4 justify-center">
            <Link to="/mood">
              <Button size="lg" className="rounded-full">
                Start Your Journey
              </Button>
            </Link>
            <Link to="/auth">
              <Button size="lg" variant="outline" className="rounded-full">
                Sign In
              </Button>
            </Link>
          </div>
        </section>

        {/* 🌈 Feature Grid */}
        <section className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Link key={index} to={feature.link}>
                <Card className="h-full transition-all duration-300 hover:shadow-lg hover:-translate-y-1 border-2 hover:border-primary/50">
                  <CardHeader>
                    <div
                      className={`w-12 h-12 rounded-lg bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center mb-4 ${feature.color}`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                    <CardDescription className="text-base">
                      {feature.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button variant="ghost" className="w-full">
                      Explore →
                    </Button>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </section>
      </main>
    </div>
  );
};

export default Index;
