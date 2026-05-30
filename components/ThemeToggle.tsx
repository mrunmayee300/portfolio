"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  const [theme, setTheme] = useState<"day" | "dusk">("day");

  useEffect(() => {
    const stored = localStorage.getItem("journey-theme") as "day" | "dusk" | null;
    if (stored) {
      setTheme(stored);
      document.documentElement.setAttribute("data-theme", stored);
    }
  }, []);

  const toggle = () => {
    const next = theme === "day" ? "dusk" : "day";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("journey-theme", next);
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggle}
      aria-label="Toggle day and dusk theme"
      className="shrink-0"
    >
      {theme === "day" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
    </Button>
  );
}
