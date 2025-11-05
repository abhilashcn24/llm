import { useState } from "react";
import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const MoodTracker = () => {
  const [selectedMood, setSelectedMood] = useState<string>("");
  const [note, setNote] = useState("");
  const { toast } = useToast();

  const moods = [
    { emoji: "😊", label: "Happy", color: "bg-accent/20 hover:bg-accent/40" },
    { emoji: "😌", label: "Calm", color: "bg-primary/20 hover:bg-primary/40" },
    { emoji: "😔", label: "Sad", color: "bg-muted hover:bg-muted/80" },
    { emoji: "😰", label: "Anxious", color: "bg-secondary/20 hover:bg-secondary/40" },
    { emoji: "😴", label: "Tired", color: "bg-muted hover:bg-muted/80" },
    { emoji: "😤", label: "Frustrated", color: "bg-destructive/20 hover:bg-destructive/40" },
  ];

  const handleSaveMood = () => {
    if (!selectedMood) {
      toast({
        title: "Please select a mood",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Mood saved!",
      description: "Your mood has been recorded for today.",
    });

    setSelectedMood("");
    setNote("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background">
      <Navigation />
      
      <main className="container mx-auto px-4 pt-24 pb-16">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold mb-4 text-foreground">How are you feeling today?</h1>
            <p className="text-muted-foreground">Track your mood and reflect on your emotions</p>
          </div>

          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Select Your Mood</CardTitle>
              <CardDescription>Choose the emotion that best describes how you feel right now</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-4 mb-6">
                {moods.map((mood) => (
                  <Button
                    key={mood.label}
                    variant={selectedMood === mood.label ? "default" : "outline"}
                    className={`h-24 flex flex-col gap-2 text-4xl ${mood.color}`}
                    onClick={() => setSelectedMood(mood.label)}
                  >
                    <span>{mood.emoji}</span>
                    <span className="text-sm">{mood.label}</span>
                  </Button>
                ))}
              </div>

              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Add a note (optional)</label>
                  <Textarea
                    placeholder="What's on your mind? Write about your day, thoughts, or feelings..."
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    className="min-h-32"
                  />
                </div>

                <Button onClick={handleSaveMood} className="w-full" size="lg">
                  Save Mood Entry
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Recent Moods</CardTitle>
              <CardDescription>Your mood history</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-center text-muted-foreground py-8">
                Start tracking your moods to see your history here
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default MoodTracker;
