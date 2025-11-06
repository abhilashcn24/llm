import { useState, useEffect } from "react";
import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

interface MoodEntry {
  mood: string;
  emoji: string;
  note: string;
  date: string;
}

const MoodTracker = () => {
  const [selectedMood, setSelectedMood] = useState<string>("");
  const [note, setNote] = useState("");
  const [history, setHistory] = useState<MoodEntry[]>([]);
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const moods = [
    { emoji: "😊", label: "Happy" },
    { emoji: "😌", label: "Calm" },
    { emoji: "😔", label: "Sad" },
    { emoji: "😰", label: "Anxious" },
    { emoji: "😴", label: "Tired" },
    { emoji: "😤", label: "Frustrated" },
  ];

  // ✅ Fetch mood history from MongoDB
  useEffect(() => {
    const fetchMoods = async () => {
      if (!user?.email) return;
      try {
        const res = await fetch(`http://localhost:5000/api/moods/history?userEmail=${user.email}`);
        const data = await res.json();
        if (res.ok && data.moods) {
          setHistory(data.moods);
        } else {
          toast.error(data.message || "Failed to load mood history");
        }
      } catch {
        toast.error("Backend not reachable!");
      }
    };
    fetchMoods();
  }, [user?.email]);

  // ✅ Save mood to MongoDB
  const handleSaveMood = async () => {
    if (!selectedMood) {
      toast.error("Please select a mood before saving!");
      return;
    }

    if (!user?.email) {
      toast.error("Please sign in first!");
      return;
    }

    const moodData = moods.find((m) => m.label === selectedMood);

    try {
      const response = await fetch("http://localhost:5000/api/moods/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userEmail: user.email,
          mood: selectedMood,
          emoji: moodData?.emoji,
          note,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        toast.success("Mood saved successfully!");
        // Add new mood to the top of the list
        setHistory((prev) => [
          {
            mood: selectedMood,
            emoji: moodData?.emoji || "",
            note,
            date: new Date().toLocaleString(),
          },
          ...prev,
        ]);
        setSelectedMood("");
        setNote("");
      } else {
        toast.error(data.message || "Failed to save mood");
      }
    } catch (err) {
      console.error(err);
      toast.error("Backend not reachable!");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background">
      <Navigation />
      <main className="container mx-auto px-4 pt-24 pb-16">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold mb-6 text-center text-foreground">
            How are you feeling today?
          </h1>
          <p className="text-center text-muted-foreground mb-8">
            Track your mood and reflect on your emotions.
          </p>

          {/* Select Mood */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Select Your Mood</CardTitle>
              <CardDescription>Choose the emotion that best describes how you feel right now.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-4 mb-6">
                {moods.map((m) => (
                  <Button
                    key={m.label}
                    onClick={() => setSelectedMood(m.label)}
                    variant={selectedMood === m.label ? "default" : "outline"}
                    className="h-20 flex flex-col text-3xl transition-transform hover:scale-105"
                  >
                    {m.emoji}
                    <span className="text-sm">{m.label}</span>
                  </Button>
                ))}
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Add a note (optional)</label>
                <Textarea
                  placeholder="What's on your mind? Write about your day..."
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  className="min-h-24"
                />
              </div>

              <Button onClick={handleSaveMood} className="w-full mt-4" size="lg">
                Save Mood
              </Button>
            </CardContent>
          </Card>

          {/* Recent Moods */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Moods</CardTitle>
              <CardDescription>Your mood history</CardDescription>
            </CardHeader>
            <CardContent>
              {history.length === 0 ? (
                <p className="text-center text-muted-foreground py-8">
                  No moods recorded yet!
                </p>
              ) : (
                <ul className="space-y-3">
                  {history.map((m, idx) => (
                    <li
                      key={idx}
                      className="border rounded-lg p-3 flex justify-between items-start hover:bg-muted/30 transition"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{m.emoji}</span>
                        <div>
                          <p className="font-medium">{m.mood}</p>
                          {m.note && (
                            <p className="text-sm text-muted-foreground">{m.note}</p>
                          )}
                        </div>
                      </div>
                      <p className="text-xs text-muted-foreground whitespace-nowrap">
                        {new Date(m.date).toLocaleString()}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default MoodTracker;
