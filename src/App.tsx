import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { ChatWidget } from "@/components/Chatbot/ChatWidget";
import { AnimatePresence, motion } from "framer-motion";

// Import all your pages
import Index from "./pages/Index";
import Auth from "./pages/Auth";
import MoodTracker from "./pages/MoodTracker";
import BreathingExercises from "./pages/BreathingExercises";
import Games from "./pages/Games";
import Connect from "./pages/Connect";
import Music from "./pages/Music";
import ChatbotPage from "./pages/ChatbotPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

// ✅ Page transition wrapper
const PageWrapper = ({ children }: { children: React.ReactNode }) => {
  const variants = {
    initial: { opacity: 0, y: 20 },
    enter: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
    exit: { opacity: 0, y: -20, transition: { duration: 0.4, ease: "easeIn" } },
  };

  return (
    <motion.div
      variants={variants}
      initial="initial"
      animate="enter"
      exit="exit"
      className="min-h-screen transition-bg" // 👈 adds smooth background fade
    >
      {children}
    </motion.div>
  );
};

// ✅ Animated routing
const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageWrapper><Index /></PageWrapper>} />
        <Route path="/auth" element={<PageWrapper><Auth /></PageWrapper>} />
        <Route path="/mood" element={<PageWrapper><MoodTracker /></PageWrapper>} />
        <Route path="/breathing" element={<PageWrapper><BreathingExercises /></PageWrapper>} />
        <Route path="/games" element={<PageWrapper><Games /></PageWrapper>} />
        <Route path="/connect" element={<PageWrapper><Connect /></PageWrapper>} />
        <Route path="/music" element={<PageWrapper><Music /></PageWrapper>} />
        <Route path="/chatbot" element={<PageWrapper><ChatbotPage /></PageWrapper>} />
        <Route path="*" element={<PageWrapper><NotFound /></PageWrapper>} />
      </Routes>
    </AnimatePresence>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <BrowserRouter>
        <AnimatedRoutes />
      </BrowserRouter>
      {/* ✅ Global Chat Widget (visible everywhere) */}
      <ChatWidget />
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
