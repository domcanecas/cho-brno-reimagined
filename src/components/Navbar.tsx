import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: "setkani", label: "Setkání" },
    { id: "program", label: "Program" },
    { id: "nabizime", label: "Co prožíváme" },
    { id: "o-nas", label: "O nás" },
    { id: "video", label: "Video" },
    { id: "materialy", label: "Materiály" },
    { id: "kontakt", label: "Kontakt" },
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setMobileMenuOpen(false);
    }
  };

  return (
    <div className="fixed top-0 left-0 right-0 z-50">
      <nav className="bg-background/95 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <span className="text-xl font-bold text-primary">CHO Brno</span>

            {/* Desktop Navigation - full menu visible */}
            <div className="hidden lg:flex items-center gap-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
                >
                  {item.label}
                </button>
              ))}
              <Button 
                size="sm" 
                className="bg-primary hover:bg-primary/90"
                asChild
              >
                <a href="https://forms.gle/9oUCGNEfRxjXsZNF7" target="_blank" rel="noopener noreferrer">Registrace</a>
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <div className="lg:hidden flex items-center gap-4">
              <Button 
                size="sm" 
                className="bg-primary hover:bg-primary/90"
                asChild
              >
                <a href="https://forms.gle/9oUCGNEfRxjXsZNF7" target="_blank" rel="noopener noreferrer">Registrace</a>
              </Button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-foreground"
                aria-label={mobileMenuOpen ? "Zavřít nabídku" : "Otevřít nabídku"}
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation Menu */}
          {mobileMenuOpen && (
            <div className="lg:hidden py-4 animate-fade-in">
              <div className="flex flex-col gap-4">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors py-2 text-left"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </nav>
      
    </div>
  );
};

export default Navbar;
