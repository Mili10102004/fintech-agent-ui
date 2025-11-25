import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60">
      <div className="container flex h-16 items-center justify-between px-6">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <span className="text-lg font-bold">C</span>
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground">Chanakya</h1>
            <p className="text-xs text-muted-foreground">AI for Smart Financial Decisions</p>
          </div>
        </Link>
        
        <nav className="hidden md:flex items-center gap-8">
          <Link to="/about" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            About
          </Link>
          <Link to="/features" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Features
          </Link>
          <Link to="/login" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Login
          </Link>
          <Button asChild>
            <Link to="/signup">Get Started</Link>
          </Button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
