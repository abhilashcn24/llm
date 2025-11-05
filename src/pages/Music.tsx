import { useState } from "react";
import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Pause, Play, Volume2 } from "lucide-react";
import { Slider } from "@/components/ui/slider";

const Music = () => {
  const [playing, setPlaying] = useState<number | null>(null);
  const [volume, setVolume] = useState([70]);

  const tracks = [
    {
      title: "Ocean Waves",
      description: "Gentle waves lapping on the shore",
      duration: "30:00",
      category: "Nature Sounds",
    },
    {
      title: "Rain & Thunder",
      description: "Peaceful rainfall with distant thunder",
      duration: "45:00",
      category: "Nature Sounds",
    },
    {
      title: "Forest Ambience",
      description: "Birds chirping in a serene forest",
      duration: "60:00",
      category: "Nature Sounds",
    },
    {
      title: "Meditation Music",
      description: "Calming meditation tones",
      duration: "20:00",
      category: "Ambient",
    },
    {
      title: "Piano Serenity",
      description: "Soft piano melodies for relaxation",
      duration: "35:00",
      category: "Music",
    },
    {
      title: "White Noise",
      description: "Pure white noise for focus",
      duration: "∞",
      category: "Focus",
    },
  ];

  const togglePlay = (index: number) => {
    if (playing === index) {
      setPlaying(null);
    } else {
      setPlaying(index);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background">
      <Navigation />
      
      <main className="container mx-auto px-4 pt-24 pb-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold mb-4 text-foreground">Soothing Sounds</h1>
            <p className="text-muted-foreground">Relax with calming music and ambient sounds</p>
          </div>

          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Volume2 className="w-5 h-5" />
                Volume Control
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Slider
                value={volume}
                onValueChange={setVolume}
                max={100}
                step={1}
                className="w-full"
              />
              <p className="text-center mt-2 text-sm text-muted-foreground">{volume[0]}%</p>
            </CardContent>
          </Card>

          <div className="grid gap-4">
            {tracks.map((track, index) => (
              <Card key={index} className="transition-all hover:shadow-md">
                <CardContent className="flex items-center justify-between p-6">
                  <div className="flex-1">
                    <div className="flex items-start gap-4">
                      <Button
                        size="icon"
                        variant={playing === index ? "default" : "outline"}
                        onClick={() => togglePlay(index)}
                        className="shrink-0"
                      >
                        {playing === index ? (
                          <Pause className="w-4 h-4" />
                        ) : (
                          <Play className="w-4 h-4" />
                        )}
                      </Button>
                      
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg mb-1">{track.title}</h3>
                        <p className="text-sm text-muted-foreground mb-2">{track.description}</p>
                        <div className="flex gap-4 text-xs text-muted-foreground">
                          <span className="bg-primary/10 text-primary px-2 py-1 rounded">
                            {track.category}
                          </span>
                          <span>{track.duration}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Music;
