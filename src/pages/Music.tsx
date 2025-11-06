import { useState, useRef, useEffect } from "react";
import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Pause, Play, Volume2 } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { toast } from "sonner";

const Music = () => {
  const [playing, setPlaying] = useState<number | null>(null);
  const [volume, setVolume] = useState([70]);
  const audioRefs = useRef<(HTMLAudioElement | null)[]>([]);

  const tracks = [
    {
      title: "Ocean Waves",
      description: "Gentle waves lapping on the shore",
      duration: "30:00",
      category: "Nature Sounds",
      src: "/sounds/ocean.mp3",
    },
    {
      title: "Rain & Thunder",
      description: "Peaceful rainfall with distant thunder",
      duration: "45:00",
      category: "Nature Sounds",
      src: "/sounds/rain.mp3",
    },
    {
      title: "Forest Ambience",
      description: "Birds chirping in a serene forest",
      duration: "60:00",
      category: "Nature Sounds",
      src: "/sounds/forest.mp3",
    },
    {
      title: "Meditation Music",
      description: "Calming meditation tones",
      duration: "20:00",
      category: "Ambient",
      src: "/sounds/meditation.mp3",
    },
    {
      title: "Piano Serenity",
      description: "Soft piano melodies for relaxation",
      duration: "35:00",
      category: "Music",
      src: "/sounds/piano.mp3",
    },
    {
      title: "White Noise",
      description: "Pure white noise for focus",
      duration: "∞",
      category: "Focus",
      src: "/sounds/white-noise.mp3",
    },
  ];

  // 🎵 Play / Pause Logic
  const togglePlay = (index: number) => {
    const currentAudio = audioRefs.current[index];
    if (!currentAudio) return;

    // Pause previously playing audio
    if (playing !== null && playing !== index) {
      const prevAudio = audioRefs.current[playing];
      if (prevAudio) prevAudio.pause();
    }

    // Toggle current track
    if (playing === index) {
      currentAudio.pause();
      setPlaying(null);
      toast.info(`Paused: ${tracks[index].title}`);
    } else {
      currentAudio.volume = volume[0] / 100;
      currentAudio
        .play()
        .then(() => {
          setPlaying(index);
          toast.success(`Now Playing: ${tracks[index].title}`);
        })
        .catch(() => {
          toast.error("Unable to play sound. Check file path or browser permissions.");
        });
    }
  };

  // 🎚️ Volume Control Sync
  useEffect(() => {
    audioRefs.current.forEach((audio) => {
      if (audio) audio.volume = volume[0] / 100;
    });
  }, [volume]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background">
      <Navigation />

      <main className="container mx-auto px-4 pt-24 pb-16">
        <div className="max-w-4xl mx-auto">
          {/* Page Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold mb-4 text-foreground">Soothing Sounds</h1>
            <p className="text-muted-foreground">
              Relax with calming music and ambient sounds
            </p>
          </div>

          {/* Volume Control */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Volume2 className="w-5 h-5" />
                Volume Control
              </CardTitle>
              <CardDescription>Adjust the playback volume for all tracks</CardDescription>
            </CardHeader>
            <CardContent>
              <Slider
                value={volume}
                onValueChange={setVolume}
                max={100}
                step={1}
                className="w-full"
              />
              <p className="text-center mt-2 text-sm text-muted-foreground">
                {volume[0]}%
              </p>
            </CardContent>
          </Card>

          {/* Track List */}
          <div className="grid gap-4">
            {tracks.map((track, index) => (
              <Card key={index} className="transition-all hover:shadow-md">
                <CardContent className="flex items-center justify-between p-6">
                  <div className="flex-1">
                    <div className="flex items-start gap-4">
                      {/* Play / Pause Button */}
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

                      {/* Track Info */}
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg mb-1">{track.title}</h3>
                        <p className="text-sm text-muted-foreground mb-2">
                          {track.description}
                        </p>
                        <div className="flex gap-4 text-xs text-muted-foreground">
                          <span className="bg-primary/10 text-primary px-2 py-1 rounded">
                            {track.category}
                          </span>
                          <span>{track.duration}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Hidden Audio Element with Loop Enabled */}
                  <audio
                    ref={(el) => (audioRefs.current[index] = el)}
                    src={track.src}
                    preload="auto"
                    loop // 🔁 Always loop
                    onEnded={() => setPlaying(null)}
                  />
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
