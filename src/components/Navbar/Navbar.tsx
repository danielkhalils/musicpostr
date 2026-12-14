import { useState, useEffect } from "react";
import { Menu, Sun, Moon, Smartphone } from "lucide-react";
import { Button } from "../ui/button";
import { Sheet, SheetContent, SheetTrigger } from "../ui/sheet";

const NAV_LINKS = [
  { href: "#sobre", label: "O que é" },
  { href: "#como-funciona", label: "Como funciona" },
  { href: "#recursos", label: "Recursos" },
  { href: "#baixar", label: "Baixar" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem("musicpostr_theme");
    return savedTheme ? savedTheme === "dark" : true;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDarkMode) {
      root.classList.add("dark");
      localStorage.setItem("musicpostr_theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("musicpostr_theme", "light");
    }
  }, [isDarkMode]);

  const toggleTheme = () => {
    setIsDarkMode((prev) => !prev);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/80 bg-background/80 backdrop-blur-md">
      <div className="max-w-6xl mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Esquerda: Menu Mobile + Logo */}
        <div className="flex items-center gap-3">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden text-foreground"
                aria-label="Abrir menu"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[280px]">
              <div className="flex flex-col gap-6 py-6">
                <a
                  href="#inicio"
                  className="flex items-center gap-2.5 font-bold text-lg text-foreground uppercase tracking-wider"
                  onClick={() => setIsOpen(false)}
                >
                  <img
                    src="/icon_transparent_512x512.png"
                    alt="Musicpostr"
                    className="h-7 w-7 rounded-lg object-contain"
                  />
                  <span>Musicpostr</span>
                </a>
                <nav className="flex flex-col gap-4 text-base font-medium text-muted-foreground">
                  {NAV_LINKS.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className="transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </a>
                  ))}
                </nav>
                <a href="#baixar" onClick={() => setIsOpen(false)}>
                  <Button className="w-full rounded-full gap-2">
                    <Smartphone className="h-4 w-4" />
                    Baixar o App
                  </Button>
                </a>
              </div>
            </SheetContent>
          </Sheet>

          <a
            href="#inicio"
            className="flex items-center gap-2.5 font-extrabold text-lg sm:text-xl tracking-wider text-foreground uppercase"
          >
            <img
              src="/icon_transparent_512x512.png"
              alt="Musicpostr"
              className="h-8 w-8 rounded-xl object-contain"
            />
            <span>Musicpostr</span>
          </a>
        </div>

        {/* Centro: Links de Navegação (Desktop) */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-muted-foreground">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Direita: Tema + CTA */}
        <div className="flex items-center gap-2.5">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            className="rounded-full text-muted-foreground hover:text-foreground cursor-pointer"
            aria-label={isDarkMode ? "Mudar para tema claro" : "Mudar para tema escuro"}
          >
            {isDarkMode ? (
              <Sun className="h-4 w-4 text-amber-400" />
            ) : (
              <Moon className="h-4 w-4 text-primary" />
            )}
          </Button>

          <a href="#baixar" className="hidden sm:inline-flex">
            <Button className="rounded-full px-5 text-xs font-semibold gap-2 shadow-sm shadow-primary/20 cursor-pointer">
              <Smartphone className="h-3.5 w-3.5" />
              Baixar App
            </Button>
          </a>
        </div>
      </div>
    </header>
  );
}
