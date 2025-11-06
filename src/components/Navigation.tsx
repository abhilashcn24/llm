import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Heart,
  Home,
  Music,
  Palette,
  Smile,
  Users,
  Wind,
  Bot,
  LogOut,
} from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export const Navigation = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [user, setUser] = useState<{ email: string } | null>(null);

  // ✅ Load user from localStorage
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  // ✅ Logout handler
  const handleLogout = () => {
    localStorage.removeItem("user");
    toast.info("You’ve been logged out.");
    setUser(null);
    navigate("/auth");
  };

  // ✅ Navigation items
  const navItems = [
    { path: "/", icon: Home, label: "Home" },
    { path: "/mood", icon: Smile, label: "Mood" },
    { path: "/breathing", icon: Wind, label: "Breathe" },
    { path: "/games", icon: Palette, label: "Games" },
    { path: "/music", icon: Music, label: "Music" },
    { path: "/connect", icon: Users, label: "Connect" },
    { path: "/chatbot", icon: Bot, label: "Chatbot" }, // ✅ Proper Chatbot icon
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-card/80 backdrop-blur-lg border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* ✅ Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 text-xl font-semibold text-primary"
          >
            <Heart className="w-6 h-6" fill="currentColor" />
            <span>Serenity</span>
          </Link>

          {/* ✅ Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
                    isActive
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-sm font-medium">{item.label}</span>
                </Link>
              );
            })}

            {/* ✅ Theme Toggle */}
            <ThemeToggle />

            {/* ✅ User Auth Buttons */}
            {user ? (
              <Button
                variant="destructive"
                size="sm"
                className="flex items-center gap-2"
                onClick={handleLogout}
              >
                <LogOut className="w-4 h-4" /> Logout
              </Button>
            ) : (
              <Button size="sm" onClick={() => navigate("/auth")}>
                Sign In
              </Button>
            )}
          </div>

          {/* ✅ Mobile Actions */}
          <div className="md:hidden flex items-center gap-2">
            <ThemeToggle />
          </div>
        </div>
      </div>
    </nav>
  );
};
