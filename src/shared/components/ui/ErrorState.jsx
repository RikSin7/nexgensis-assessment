import { AlertCircle } from 'lucide-react';

export default function ErrorState({ message }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-4">
      <div className="flex items-center justify-center w-20 h-20 rounded-2xl bg-danger-muted mb-6">
        <AlertCircle className="w-10 h-10 text-danger" />
      </div>
      <h3 className="text-lg font-semibold text-text mb-2">Something went wrong</h3>
      <p className="text-sm text-text-muted text-center max-w-sm">
        {message || 'Failed to load books. Please try again later.'}
      </p>
    </div>
  );
}