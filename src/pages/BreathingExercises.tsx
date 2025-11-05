import { useState, useEffect } from "react";
import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Pause, Play } from "lucide-react";

const BreathingExercises = () => {
  const [isActive, setIsActive] = useState(false);
  const [phase, setPhase] = useState<"inhale" | "hold" | "exhale">("inhale");
  const [countdown, setCountdown] = useState(4);

  const exercises = [
    {
      name: "4-7-8 Breathing",
      description: "Inhale for 4, hold for 7, exhale for 8",
      duration: "5 minutes",
    },
    {
      name: "Box Breathing",
      description: "Inhale, hold, exhale, hold - all for 4 counts",
      duration: "3 minutes",
    },
    {
      name: "Deep Belly Breathing",
      description: "Slow, deep breaths focusing on your belly",
      duration: "10 minutes",
    },
  ];

  useEffect(() => {
    if (!isActive) return;

    const interval = setInterval(() => {
      setCountdown((prev) => {
        if (prev > 1) return prev - 1;

        // Move to next phase
        if (phase === "inhale") {
          setPhase("hold");
          return 4;
        } else if (phase === "hold") {
          setPhase("exhale");
          return 4;
        } else {
          setPhase("inhale");
          return 4;
        }
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isActive, phase]);

  const toggleExercise = () => {
    setIsActive(!isActive);
    if (!isActive) {
      setPhase("inhale");
      setCountdown(4);
    }
  };

  const getPhaseColor = () => {
    switch (phase) {
      case "inhale":
        return "from-primary to-primary/50";
      case "hold":
        return "from-secondary to-secondary/50";
      case "exhale":
        return "from-accent to-accent/50";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background">
      <Navigation />
      
      <main className="container mx-auto px-4 pt-24 pb-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold mb-4 text-foreground">Breathing Exercises</h1>
            <p className="text-muted-foreground">Take a moment to breathe and find your calm</p>
          </div>

          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-center">Guided Breathing</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center">
              <div
                className={`relative w-64 h-64 rounded-full bg-gradient-to-br ${getPhaseColor()} flex items-center justify-center transition-all duration-1000 ${
                  isActive ? "scale-110" : "scale-100"
                }`}
              >
                <div className="text-center text-white">
                  <div className="text-6xl font-bold mb-2">{countdown}</div>
                  <div className="text-xl uppercase tracking-wider">{phase}</div>
                </div>
              </div>

              <Button
                onClick={toggleExercise}
                size="lg"
                className="mt-8 rounded-full w-32"
              >
                {isActive ? (
                  <>
                    <Pause className="w-5 h-5 mr-2" /> Pause
                  </>
                ) : (
                  <>
                    <Play className="w-5 h-5 mr-2" /> Start
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          <div className="grid md:grid-cols-3 gap-6">
            {exercises.map((exercise, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="text-lg">{exercise.name}</CardTitle>
                  <CardDescription>{exercise.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">Duration: {exercise.duration}</p>
                  <Button variant="outline" className="w-full">
                    Try This
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default BreathingExercises;
