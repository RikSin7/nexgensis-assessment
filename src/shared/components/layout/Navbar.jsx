import { BookOpen } from "lucide-react";
import Container from "./Container";

function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-surface/80 backdrop-blur-lg">
      <Container>
        <div className="flex items-center justify-between py-4">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-primary-muted">
              <BookOpen className="w-5 h-5 text-primary" />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-text">
              BookShelf
            </h1>
          </div>

          <p className="text-sm font-medium text-text-muted">
            Built with ❤️ by Ritik
          </p>
        </div>
      </Container>
    </header>
  );
}

export default Navbar;