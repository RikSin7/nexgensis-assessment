import { BookOpen, ArrowLeft } from "lucide-react";
import Button from "./Button";

function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4 bg-background">
      <div className="w-full max-w-md rounded-2xl bg-surface border border-border p-10 text-center shadow-lg">
        <div className="flex items-center justify-center w-20 h-20 mx-auto rounded-2xl bg-surface-hover mb-6">
          <BookOpen className="w-10 h-10 text-text-muted" />
        </div>

        <h1 className="text-5xl font-extrabold text-text mb-2">404</h1>
        <p className="text-lg font-medium text-text-secondary mb-2">Page Not Found</p>
        <p className="text-sm text-text-muted mb-8">
          Sorry, the page you are looking for could not be found or has been removed.
        </p>

        <Button
          onClick={() => window.history.back()}
          variant="primary"
        >
          <ArrowLeft className="w-4 h-4" />
          Go Back
        </Button>
      </div>
    </div>
  );
}

export default NotFound;