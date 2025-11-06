// src/pages/Games.tsx
import React, { useEffect, useRef, useState } from "react";
import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { toast } from "sonner";
import { ArrowLeft, Palette, Brain, Grid, Leaf, Calculator } from "lucide-react";

/** View Types */
type View = "menu" | "tictactoe" | "math" | "snake" | "mandala" | "memory";

/* ==========================================
   MAIN GAMES PAGE
   ========================================== */
export default function Games() {
  const [view, setView] = useState<View>("menu");

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background">
      <Navigation />
      <main className="container mx-auto px-4 pt-24 pb-16">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-4xl font-bold mb-3 text-foreground">Mindful Games</h1>
          <p className="text-muted-foreground mb-8">Play, relax and gain calm focus</p>

          {view === "menu" && (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <GameCard title="Tic Tac Toe" desc="Classic 2-player" icon={Grid} onClick={() => setView("tictactoe")} />
              <GameCard title="🧮 Quick Math" desc="Solve as fast as you can" icon={Calculator} onClick={() => setView("math")} />
              <GameCard title="Snake" desc="Grow by eating food" icon={Leaf} onClick={() => setView("snake")} />
              <GameCard title="Mandala" desc="Color mandala patterns" icon={Palette} onClick={() => setView("mandala")} />
              <GameCard title="Memory Match" desc="Flip & match themes" icon={Brain} onClick={() => setView("memory")} />
            </div>
          )}

          {view === "tictactoe" && <TicTacToe onBack={() => setView("menu")} />}
          {view === "math" && <QuickMath onBack={() => setView("menu")} />}
          {view === "snake" && <SnakeGame onBack={() => setView("menu")} />}
          {view === "mandala" && <MandalaColoring onBack={() => setView("menu")} />}
          {view === "memory" && <MemoryMatch onBack={() => setView("menu")} />}
        </div>
      </main>
    </div>
  );
}

/* ==========================================
   GAME CARD COMPONENT
   ========================================== */
function GameCard({ title, desc, icon: Icon, onClick }: any) {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader>
        <div className="flex items-center gap-3">
          <Icon className="w-6 h-6 text-primary" />
          <CardTitle>{title}</CardTitle>
        </div>
        <CardDescription>{desc}</CardDescription>
      </CardHeader>
      <CardContent>
        <Button variant="outline" className="w-full" onClick={onClick}>
          Play
        </Button>
      </CardContent>
    </Card>
  );
}

/* ==========================================
   TIC TAC TOE
   ========================================== */
function TicTacToe({ onBack }: { onBack: () => void }) {
  const [board, setBoard] = useState<(null | "X" | "O")[]>(Array(9).fill(null));
  const [turn, setTurn] = useState<"X" | "O">("X");
  const [winner, setWinner] = useState<null | "X" | "O" | "draw">(null);

  function calcWinner(b: (null | "X" | "O")[]) {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8],
      [0, 3, 6], [1, 4, 7], [2, 5, 8],
      [0, 4, 8], [2, 4, 6]
    ];
    for (const [a, b1, c] of lines) {
      if (b[a] && b[a] === b[b1] && b[a] === b[c]) return b[a];
    }
    if (b.every(Boolean)) return "draw";
    return null;
  }

  function play(i: number) {
    if (board[i] || winner) return;
    const newBoard = [...board];
    newBoard[i] = turn;
    setBoard(newBoard);
    const win = calcWinner(newBoard);
    if (win) setWinner(win);
    setTurn(turn === "X" ? "O" : "X");
  }

  return (
    <Card className="mt-6">
      <CardHeader className="flex justify-between items-center">
        <CardTitle>Tic Tac Toe</CardTitle>
        <Button variant="secondary" size="sm" onClick={onBack}><ArrowLeft className="w-4 h-4 mr-2" />Back</Button>
      </CardHeader>
      <CardContent className="text-center">
        <div className="grid grid-cols-3 gap-2 max-w-xs mx-auto mt-4">
          {board.map((cell, i) => (
            <button key={i} onClick={() => play(i)} className="w-20 h-20 border text-3xl flex items-center justify-center rounded-lg bg-card">{cell}</button>
          ))}
        </div>
        {winner && <p className="mt-4 font-semibold">{winner === "draw" ? "Draw!" : `${winner} wins!`}</p>}
      </CardContent>
    </Card>
  );
}

/* ==========================================
   QUICK MATH GAME
   ========================================== */
function QuickMath({ onBack }: { onBack: () => void }) {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [score, setScore] = useState(0);
  const [running, setRunning] = useState(false);
  const [timeLeft, setTimeLeft] = useState(10);
  const correctAnswer = useRef<number>(0);

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          nextQuestion();
          return 10;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [running]);

  function randomInt(min: number, max: number) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function nextQuestion() {
    const ops = ["+", "-", "×"];
    const op = ops[Math.floor(Math.random() * ops.length)];
    let a = randomInt(1, 20), b = randomInt(1, 20), q = "", ans = 0;
    if (op === "+") { ans = a + b; q = `${a} + ${b}`; }
    if (op === "-") { if (a < b) [a,b] = [b,a]; ans = a - b; q = `${a} − ${b}`; }
    if (op === "×") { ans = a * b; q = `${a} × ${b}`; }
    correctAnswer.current = ans;
    setQuestion(q);
    setAnswer("");
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (Number(answer) === correctAnswer.current) {
      setScore((s) => s + 1);
      toast.success("Correct!");
    } else {
      toast.error(`Wrong! Correct was ${correctAnswer.current}`);
    }
    nextQuestion();
  }

  return (
    <Card className="mt-6">
      <CardHeader className="flex justify-between items-center">
        <CardTitle>Quick Math</CardTitle>
        <Button variant="secondary" size="sm" onClick={onBack}><ArrowLeft className="w-4 h-4 mr-2" />Back</Button>
      </CardHeader>
      <CardContent className="text-center">
        {!running ? (
          <Button onClick={() => { setRunning(true); setScore(0); nextQuestion(); }}>Start</Button>
        ) : (
          <>
            <h2 className="text-3xl font-bold mb-3">{question}</h2>
            <form onSubmit={handleSubmit}>
             <input type="number"
  autoFocus
  value={answer}
  onChange={(e) => setAnswer(e.target.value)}
  className="border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 px-4 py-2 rounded-md w-32 text-center text-xl focus:ring-2 focus:ring-primary outline-none"
/>

              <Button type="submit" className="ml-2">OK</Button>
            </form>
            <p className="mt-2">⏱ {timeLeft}s | Score: {score}</p>
          </>
        )}
      </CardContent>
    </Card>
  );
}

/* ============================
   Snake Game (fixed, smoother, slower)
   ============================ */
function SnakeGame({ onBack }: { onBack: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [running, setRunning] = useState(false);
  const [score, setScore] = useState(0);
  const [high, setHigh] = useState<number>(() =>
    Number(localStorage.getItem("snake_high_v1") || 0)
  );

  // Game constants
  const CELL = 20;
  const WIDTH = 400;
  const HEIGHT = 320;
  const SPEED = 5; // moves per second (lower → slower snake)
  const MOVE_INTERVAL = 1000 / SPEED;

  // refs for mutable game state
  const snakeRef = useRef<{ x: number; y: number }[]>([]);
  const dirRef = useRef<{ x: number; y: number }>({ x: 1, y: 0 });
  const foodRef = useRef<{ x: number; y: number }>({ x: 200, y: 200 });
  const lastMoveRef = useRef<number>(0);

  // initialize
  useEffect(() => {
    resetGame();
  }, []);

  const resetGame = () => {
    snakeRef.current = [{ x: 100, y: 100 }];
    dirRef.current = { x: 1, y: 0 };
    foodRef.current = spawnFood();
    setScore(0);
  };

  const spawnFood = () => {
    const fx = Math.floor(Math.random() * (WIDTH / CELL)) * CELL;
    const fy = Math.floor(Math.random() * (HEIGHT / CELL)) * CELL;
    return { x: fx, y: fy };
  };

  const toggleRun = () => setRunning((r) => !r);

  // key controls
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      const cur = dirRef.current;
      if (e.key === "ArrowUp" && cur.y !== 1) dirRef.current = { x: 0, y: -1 };
      if (e.key === "ArrowDown" && cur.y !== -1) dirRef.current = { x: 0, y: 1 };
      if (e.key === "ArrowLeft" && cur.x !== 1) dirRef.current = { x: -1, y: 0 };
      if (e.key === "ArrowRight" && cur.x !== -1) dirRef.current = { x: 1, y: 0 };
      if (e.key === " ") toggleRun();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  // main loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let lastTime = 0;

    const loop = (time: number) => {
      if (running && time - lastMoveRef.current > MOVE_INTERVAL) {
        updateGame();
        lastMoveRef.current = time;
      }
      draw(ctx);
      animId = requestAnimationFrame(loop);
    };

    const updateGame = () => {
      const snake = [...snakeRef.current];
      const dir = dirRef.current;
      const head = {
        x: (snake[0].x + dir.x * CELL + WIDTH) % WIDTH,
        y: (snake[0].y + dir.y * CELL + HEIGHT) % HEIGHT,
      };

      // collision
      if (snake.some((s) => s.x === head.x && s.y === head.y)) {
        toast.error("💀 Game Over!");
        if (score > high) {
          setHigh(score);
          localStorage.setItem("snake_high_v1", String(score));
        }
        resetGame();
        setRunning(false);
        return;
      }

      snake.unshift(head);

      if (head.x === foodRef.current.x && head.y === foodRef.current.y) {
        setScore((s) => s + 1);
        foodRef.current = spawnFood();
      } else {
        snake.pop();
      }

      snakeRef.current = snake;
    };

    const draw = (ctx: CanvasRenderingContext2D) => {
      ctx.fillStyle = "#f8fafc";
      ctx.fillRect(0, 0, WIDTH, HEIGHT);

      // food
      ctx.fillStyle = "#ef4444";
      ctx.fillRect(
        foodRef.current.x + 2,
        foodRef.current.y + 2,
        CELL - 4,
        CELL - 4
      );

      // snake
      ctx.fillStyle = "#10b981";
      snakeRef.current.forEach((seg, i) => {
        ctx.fillRect(seg.x + 1, seg.y + 1, CELL - 2, CELL - 2);
        if (i === 0) {
          ctx.strokeStyle = "#064e3b";
          ctx.strokeRect(seg.x + 1, seg.y + 1, CELL - 2, CELL - 2);
        }
      });

      // score
      ctx.fillStyle = "#111827";
      ctx.font = "14px sans-serif";
      ctx.fillText(`Score: ${score} | High: ${high}`, 8, 18);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running, score, high]);

  return (
    <Card className="mt-6">
      <CardHeader className="flex justify-between items-center">
        <CardTitle>Snake</CardTitle>
        <div className="flex gap-2">
          <Button variant="secondary" size="sm" onClick={onBack}>
            <ArrowLeft className="w-4 h-4 mr-2" /> Back
          </Button>
          <Button size="sm" onClick={toggleRun}>
            {running ? "Pause" : "Start"}
          </Button>
        </div>
      </CardHeader>
      <CardContent className="flex flex-col items-center">
        <canvas
          ref={canvasRef}
          width={WIDTH}
          height={HEIGHT}
          className="border rounded-lg bg-white"
        />
        <p className="text-sm text-muted-foreground mt-2">
          Arrow keys to move • Space to start/pause
        </p>
      </CardContent>
    </Card>
  );
}


/* ============================
   Mandala Coloring (Pick, Drag & Background Color)
   ============================ */
function MandalaColoring({ onBack }: { onBack: () => void }) {
  const mandalas = [
    { name: "Lotus Mandala", file: "/mandalas/mandala1.svg" },
    { name: "Flower of Life", file: "/mandalas/mandala2.svg" },
    { name: "Circular Bloom", file: "/mandalas/mandala3.svg" },
    { name: "Sacred Pattern", file: "/mandalas/mandala4.svg" },
    { name: "Mystic Spiral", file: "/mandalas/mandala5.svg" },
  ];

  const palette = [
    "#06b6d4", "#a78bfa", "#fb7185", "#fbbf24",
    "#34d399", "#f472b6", "#9ca3af", "#f87171", "#ffffff", "#000000"
  ];

  const [selected, setSelected] = useState<string | null>(null);
  const [svgContent, setSvgContent] = useState<string>("");
  const [color, setColor] = useState<string>(palette[0]);
  const [background, setBackground] = useState<string>("#ffffff");
  const [selectedName, setSelectedName] = useState<string>("");
  const [draggingColor, setDraggingColor] = useState<string | null>(null);

  // Load SVG
  useEffect(() => {
    if (!selected) return;
    fetch(selected)
      .then((r) => r.text())
      .then((tx) => setSvgContent(tx))
      .catch(() => toast.error("Failed to load mandala"));
  }, [selected]);

  // Add fill/drag handlers
  useEffect(() => {
    const container = document.getElementById("mandala-svg-container");
    if (!container) return;
    const svg = container.querySelector("svg");
    if (!svg) return;

    svg.setAttribute("width", "100%");
    svg.setAttribute("height", "auto");
    svg.style.maxWidth = "100%";
    svg.style.cursor = "pointer";

    svg.querySelectorAll("path, circle, rect, polygon").forEach((shape) => {
      shape.addEventListener("click", () => {
        (shape as SVGElement).setAttribute("fill", color);
      });

      // allow drag-drop fill
      shape.addEventListener("dragover", (e) => e.preventDefault());
      shape.addEventListener("drop", (e) => {
        e.preventDefault();
        if (draggingColor)
          (shape as SVGElement).setAttribute("fill", draggingColor);
        setDraggingColor(null);
      });
    });
  }, [svgContent, color, draggingColor]);

  // background style changes dynamically
  const mandalaContainerStyle: React.CSSProperties = {
    aspectRatio: "1 / 1",
    userSelect: "none",
    backgroundColor: background,
    transition: "background-color 0.3s ease",
  };

  return (
    <Card className="mt-6">
      <CardHeader className="flex justify-between items-center">
        <CardTitle>Mandala Coloring</CardTitle>
        <div className="flex gap-2">
          <Button variant="secondary" size="sm" onClick={onBack}>
            <ArrowLeft className="w-4 h-4 mr-2" /> Back
          </Button>
        </div>
      </CardHeader>

      <CardContent className="flex flex-col items-center">
        {!selected ? (
          <>
            <p className="mb-4 text-muted-foreground text-center">
              Pick a mandala design to color
            </p>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
              {mandalas.map((m, i) => (
                <Button
                  key={i}
                  variant="outline"
                  className="h-28 flex flex-col items-center justify-center hover:border-primary transition-all"
                  onClick={() => {
                    setSelected(m.file);
                    setSelectedName(m.name);
                  }}
                >
                  <img
                    src={m.file}
                    alt={m.name}
                    className="h-16 w-16 object-contain mb-2 opacity-80"
                  />
                  <span className="text-sm font-medium text-foreground truncate w-full text-center">
                    {m.name}
                  </span>
                </Button>
              ))}
            </div>
          </>
        ) : (
          <>
            <h2 className="text-lg font-semibold mb-3 text-foreground text-center">
              {selectedName}
            </h2>

            {/* Mandala Container */}
            <div
              id="mandala-svg-container"
              className="max-w-xl w-full flex justify-center items-center overflow-hidden border rounded-lg p-4 shadow-sm mb-6"
              style={mandalaContainerStyle}
              dangerouslySetInnerHTML={{ __html: svgContent }}
            />

            {/* Color Palette Section */}
            <div className="flex flex-col items-center mb-8">
              <p className="text-sm text-muted-foreground mb-2">
                🎨 Click to color • Right-click to set background
              </p>
              <div className="flex gap-3 flex-wrap justify-center">
                {palette.map((p) => (
                  <button
                    key={p}
                    draggable
                    onDragStart={() => setDraggingColor(p)}
                    onDragEnd={() => setDraggingColor(null)}
                    onClick={() => setColor(p)}
                    onContextMenu={(e) => {
                      e.preventDefault();
                      setBackground(p);
                      toast.info(`Background changed!`);
                    }}
                    className={`w-10 h-10 rounded-full border-2 transition-transform hover:scale-110 ${
                      color === p ? "border-foreground scale-110" : "border-border"
                    }`}
                    style={{
                      backgroundColor: p,
                      cursor: "grab",
                    }}
                    title="Click to color • Right-click for background"
                  />
                ))}
              </div>
            </div>

            <div className="flex gap-3 justify-center">
              <Button
                variant="outline"
                onClick={() => {
                  setSelected(null);
                  setSvgContent("");
                  setSelectedName("");
                  setBackground("#ffffff");
                }}
              >
                Back to Designs
              </Button>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}


/* ============================
   Memory Match — Multiple Random Themes (2025 Edition)
   ============================ */
function MemoryMatch({ onBack }: { onBack: () => void }) {
  const themes: Record<string, string[]> = {
    nature: ["🌸", "🌿", "🌙", "☀️", "🍃", "🌊", "🍁", "🌻"],
    food: ["🍕", "🍔", "🍣", "🍩", "🍓", "🍦", "🍟", "🥑"],
    love: ["❤️", "💖", "💘", "💞", "💓", "💗", "💍", "💌"],
    animals: ["🐶", "🐱", "🐼", "🐸", "🦋", "🐢", "🐰", "🦊"],
    shapes: ["🔵", "🟡", "🟥", "🟢", "⬜", "⬛", "🔺", "🔻"],
    emojis: ["😀", "😎", "😇", "🥳", "🤓", "😴", "🤩", "😈"],
  };

  const themeKeys = Object.keys(themes);
  const storageTheme = "memory_theme_v2";
  const storageDeck = "memory_deck_v2";

  const [theme, setTheme] = useState<string>(
    () =>
      localStorage.getItem(storageTheme) ||
      themeKeys[Math.floor(Math.random() * themeKeys.length)]
  );
  const [deck, setDeck] = useState<
    { id: number; value: string; flipped: boolean; matched: boolean }[]
  >(() =>
    JSON.parse(localStorage.getItem(storageDeck) || "null") ?? []
  );
  const [first, setFirst] = useState<number | null>(null);
  const [moves, setMoves] = useState(0);
  const [matches, setMatches] = useState(0);
  const [startTime, setStartTime] = useState<number | null>(null);
  const [timeTaken, setTimeTaken] = useState<number | null>(null);

  useEffect(() => {
    startGame(theme);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [theme]);

  useEffect(() => {
    localStorage.setItem(storageDeck, JSON.stringify(deck));
  }, [deck]);

  // start a new game
  function startGame(t: string) {
    const items = themes[t];
    const selectedItems = items.slice(0, 6); // limit pairs for good grid size
    const cards = [...selectedItems, ...selectedItems]
      .sort(() => Math.random() - 0.5)
      .map((v, i) => ({
        id: i,
        value: v,
        flipped: false,
        matched: false,
      }));
    setDeck(cards);
    setMoves(0);
    setMatches(0);
    setStartTime(Date.now());
    setTimeTaken(null);
    localStorage.setItem(storageTheme, t);
    toast.info(`Theme: ${t}`);
  }

  // handle flipping
  function flip(i: number) {
    setDeck((prev) => {
      const updated = [...prev];
      const card = updated[i];
      if (card.flipped || card.matched) return prev;

      card.flipped = true;
      if (first === null) {
        setFirst(i);
      } else {
        setMoves((m) => m + 1);
        const firstCard = updated[first];
        if (firstCard.value === card.value) {
          firstCard.matched = card.matched = true;
          setMatches((m) => m + 1);
          toast.success("Matched!");
          if (updated.every((c) => c.matched)) {
            const totalTime = (Date.now() - (startTime || 0)) / 1000;
            setTimeTaken(totalTime);
            toast.success(`🎉 Completed in ${totalTime.toFixed(1)}s!`);
          }
        } else {
          setTimeout(() => {
            firstCard.flipped = false;
            card.flipped = false;
            setDeck([...updated]);
          }, 800);
        }
        setFirst(null);
      }
      return [...updated];
    });
  }

  // restart
  const restart = () => startGame(theme);

  return (
    <Card className="mt-6">
      <CardHeader className="flex justify-between items-center">
        <CardTitle>Memory Match</CardTitle>
        <div className="flex gap-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={onBack}
          >
            <ArrowLeft className="w-4 h-4 mr-2" /> Back
          </Button>
          <Button
            size="sm"
            onClick={() =>
              setTheme(themeKeys[Math.floor(Math.random() * themeKeys.length)])
            }
          >
            Change Theme
          </Button>
          <Button size="sm" onClick={restart}>
            Restart
          </Button>
        </div>
      </CardHeader>

      <CardContent>
        <div className="flex flex-col items-center mb-3">
          <p className="mb-1 text-sm text-muted-foreground">
            Theme: <strong>{theme}</strong>
          </p>
          <p className="text-xs text-muted-foreground">
            Moves: {moves} | Matches: {matches}
            {timeTaken && (
              <>
                {" "}
                | Time: <strong>{timeTaken.toFixed(1)}s</strong>
              </>
            )}
          </p>
        </div>

        <div className="grid grid-cols-4 sm:grid-cols-6 gap-4 justify-center">
          {deck.map((c, i) => (
            <button
              key={c.id}
              onClick={() => flip(i)}
              className={`h-20 w-20 sm:h-24 sm:w-24 border rounded-lg text-3xl flex items-center justify-center transition-all duration-300 ${
                c.flipped || c.matched
                  ? "bg-primary/10 text-4xl"
                  : "bg-muted hover:bg-muted/70"
              }`}
            >
              {c.flipped || c.matched ? c.value : "❓"}
            </button>
          ))}
        </div>

        <div className="flex justify-center mt-6 gap-3">
          <Button variant="outline" onClick={restart}>
            🔁 Restart
          </Button>
          <Button
            variant="outline"
            onClick={() =>
              setTheme(themeKeys[Math.floor(Math.random() * themeKeys.length)])
            }
          >
            🎨 New Random Theme
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
