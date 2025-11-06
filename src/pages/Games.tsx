import { useRef, useState, useEffect } from "react";
import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Eraser, Palette, Sparkles, Brain, ArrowLeft } from "lucide-react";
import { toast } from "sonner";

const Games = () => {
  // 🎨 DRAWING CANVAS STATE
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [color, setColor] = useState("#06b6d4");

  // 🎮 VIEW CONTROL STATE
  const [view, setView] = useState<"menu" | "drawing" | "mandala" | "memory">("menu");

  // 🧠 MEMORY GAME STATE
  const [memoryCards, setMemoryCards] = useState<{ id: number; flipped: boolean; matched: boolean; value: string }[]>([]);
  const [firstCard, setFirstCard] = useState<number | null>(null);

  // 🪷 MANDALA STATE
  const [selectedMandala, setSelectedMandala] = useState<string | null>(null);
  const [svgContent, setSvgContent] = useState<string>("");
  const [selectedColor, setSelectedColor] = useState("#06b6d4");

  // COLORS
  const colors = [
    "#06b6d4", "#a78bfa", "#fb7185", "#fbbf24", "#34d399", "#f472b6", "#9ca3af", "#f87171",
  ];

  // 🪷 Mandala options
  const mandalas = [
    { name: "Lotus Mandala", file: "mandalas/mandala1.svg" },
    { name: "Flower of Life", file: "mandalas/mandala2.svg" },
    { name: "Circular Bloom", file: "mandalas/mandala3.svg" },
    { name: "Sacred Pattern", file: "mandalas/mandala4.svg" },
    { name: "Mystic Spiral", file: "mandalas/mandala5.svg" },
  ];

  // Initialize Drawing Canvas
  useEffect(() => {
    if (view !== "drawing") return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }, [view]);

  // --- DRAWING GAME LOGIC ---
  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    setIsDrawing(true);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.beginPath();
    ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.strokeStyle = color;
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
    ctx.stroke();
  };

  const stopDrawing = () => setIsDrawing(false);

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    toast.info("Canvas cleared!");
  };

  // --- MEMORY MATCH GAME ---
  const startMemoryGame = () => {
    const items = ["🌿", "🌸", "☁️", "🌙", "🕊️", "🍃"];
    const shuffled = [...items, ...items]
      .sort(() => Math.random() - 0.5)
      .map((val, index) => ({
        id: index,
        value: val,
        flipped: false,
        matched: false,
      }));
    setMemoryCards(shuffled);
    setFirstCard(null);
    setView("memory");
    toast.success("Memory Match started!");
  };

  const flipCard = (index: number) => {
    setMemoryCards((prev) => {
      const updated = [...prev];
      const card = updated[index];
      if (card.flipped || card.matched) return prev;

      card.flipped = true;

      if (firstCard === null) {
        setFirstCard(index);
      } else {
        const first = updated[firstCard];
        if (first.value === card.value) {
          first.matched = card.matched = true;
          toast.success("Matched!");
        } else {
          setTimeout(() => {
            updated[firstCard].flipped = false;
            updated[index].flipped = false;
            setMemoryCards([...updated]);
          }, 800);
        }
        setFirstCard(null);
      }
      return [...updated];
    });
  };

  // --- MANDALA COLORING GAME ---
  useEffect(() => {
    if (!selectedMandala) return;
    fetch(selectedMandala)
      .then((res) => res.text())
      .then((data) => setSvgContent(data))
      .catch(() => toast.error("Failed to load mandala"));
  }, [selectedMandala]);

  useEffect(() => {
    if (!svgContent) return;
    const svgContainer = document.getElementById("mandala-svg-container");
    if (!svgContainer) return;
    const svgElement = svgContainer.querySelector("svg");
    if (!svgElement) return;

    svgElement.querySelectorAll("path, circle, rect, polygon").forEach((shape) => {
      shape.setAttribute("cursor", "pointer");
      shape.addEventListener("click", () => {
        shape.setAttribute("fill", selectedColor);
      });
    });
  }, [svgContent, selectedColor]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background">
      <Navigation />
      <main className="container mx-auto px-4 pt-24 pb-16">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-4xl font-bold mb-3 text-foreground">Art & Games</h1>
          <p className="text-muted-foreground mb-10">
            Express yourself through creativity and calm challenges
          </p>

          {/* MAIN MENU */}
          {view === "menu" && (
            <div className="grid md:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>🎨 Drawing Canvas</CardTitle>
                  <CardDescription>Draw and express your creativity</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="outline" className="w-full" onClick={() => setView("drawing")}>
                    Start Drawing
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>🪷 Mandala Coloring</CardTitle>
                  <CardDescription>Color calming mandala designs</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="outline" className="w-full" onClick={() => setView("mandala")}>
                    Choose Mandala
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>🧠 Memory Match</CardTitle>
                  <CardDescription>Test and relax your mind</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="outline" className="w-full" onClick={startMemoryGame}>
                    Start Game
                  </Button>
                </CardContent>
              </Card>
            </div>
          )}

          {/* DRAWING CANVAS */}
          {view === "drawing" && (
            <Card className="mt-8">
              <CardHeader>
                <CardTitle className="flex items-center justify-center gap-2">
                  <Palette className="w-5 h-5" /> Drawing Canvas
                </CardTitle>
                <CardDescription>Let your creativity flow</CardDescription>
              </CardHeader>
              <CardContent>
                <canvas
                  ref={canvasRef}
                  width={800}
                  height={500}
                  className="w-full border-2 border-border rounded-lg bg-white cursor-crosshair"
                  onMouseDown={startDrawing}
                  onMouseMove={draw}
                  onMouseUp={stopDrawing}
                  onMouseLeave={stopDrawing}
                />
                <div className="flex items-center justify-between flex-wrap mt-4 gap-4">
                  <div className="flex gap-2">
                    {colors.map((c) => (
                      <button
                        key={c}
                        onClick={() => setColor(c)}
                        className={`w-10 h-10 rounded-full border-2 transition-transform hover:scale-110 ${
                          color === c ? "border-foreground scale-110" : "border-border"
                        }`}
                        style={{ backgroundColor: c }}
                      />
                    ))}
                  </div>
                  <Button variant="outline" onClick={clearCanvas}>
                    <Eraser className="w-4 h-4 mr-2" /> Clear
                  </Button>
                </div>
              </CardContent>
              <Button variant="secondary" className="mt-6" onClick={() => setView("menu")}>
                <ArrowLeft className="w-4 h-4 mr-2" /> Back to Menu
              </Button>
            </Card>
          )}

          {/* MANDALA COLORING */}
          {view === "mandala" && (
            <>
              {!selectedMandala ? (
                <Card className="mt-8">
                  <CardHeader>
                    <CardTitle className="flex items-center justify-center gap-2">
                      <Sparkles className="w-5 h-5" /> Select a Mandala
                    </CardTitle>
                    <CardDescription>Pick one to start coloring</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
                      {mandalas.map((m, i) => (
                        <Button
                          key={i}
                          variant="outline"
                          onClick={() => {
                            setSelectedMandala(m.file);
                            toast.success(`${m.name} loaded`);
                          }}
                          className="h-32 flex flex-col justify-center items-center border-2 hover:border-primary transition-all"
                        >
                          <img src={m.file} alt={m.name} className="w-20 h-20 object-contain mb-2 opacity-80" />
                          <span className="text-sm font-medium">{m.name}</span>
                        </Button>
                      ))}
                    </div>
                    <Button variant="secondary" className="mt-6" onClick={() => setView("menu")}>
                      <ArrowLeft className="w-4 h-4 mr-2" /> Back to Menu
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                <Card className="mt-8 text-center">
                  <CardHeader>
                    <CardTitle className="flex items-center justify-center gap-2">
                      <Palette className="w-5 h-5" /> Coloring Canvas
                    </CardTitle>
                    <CardDescription>Click any section to color it</CardDescription>
                  </CardHeader>
                  <CardContent className="flex flex-col items-center">
                    <div
                      id="mandala-svg-container"
                      className="max-w-lg w-full flex justify-center items-center mb-6"
                      dangerouslySetInnerHTML={{ __html: svgContent }}
                    />
                    <div className="flex gap-2 flex-wrap justify-center mb-8">
                      {colors.map((c) => (
                        <button
                          key={c}
                          onClick={() => setSelectedColor(c)}
                          className={`w-10 h-10 rounded-full border-2 transition-transform hover:scale-110 ${
                            selectedColor === c ? "border-foreground scale-110" : "border-border"
                          }`}
                          style={{ backgroundColor: c }}
                        />
                      ))}
                    </div>
                    <Button
                      variant="secondary"
                      onClick={() => {
                        setSelectedMandala(null);
                        setSvgContent("");
                      }}
                    >
                      <ArrowLeft className="w-4 h-4 mr-2" /> Back to Mandalas
                    </Button>
                  </CardContent>
                </Card>
              )}
            </>
          )}

          {/* MEMORY MATCH */}
          {view === "memory" && (
            <Card className="mt-8 text-center">
              <CardHeader>
                <CardTitle className="flex items-center justify-center gap-2">
                  <Brain className="w-5 h-5" /> Memory Match
                </CardTitle>
                <CardDescription>Flip the cards to find pairs</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-4 gap-4 justify-center">
                  {memoryCards.map((card, index) => (
                    <button
                      key={card.id}
                      onClick={() => flipCard(index)}
                      disabled={card.matched}
                      className={`h-24 w-24 rounded-lg text-3xl flex items-center justify-center font-bold border transition-all ${
                        card.flipped || card.matched
                          ? "bg-primary/10 text-primary border-primary"
                          : "bg-muted border-border"
                      }`}
                    >
                      {card.flipped || card.matched ? card.value : "❓"}
                    </button>
                  ))}
                </div>
              </CardContent>
              <Button variant="secondary" className="mt-6" onClick={() => setView("menu")}>
                <ArrowLeft className="w-4 h-4 mr-2" /> Back to Menu
              </Button>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
};

export default Games;
