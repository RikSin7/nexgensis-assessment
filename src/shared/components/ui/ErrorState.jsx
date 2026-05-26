import { AlertCircle } from 'lucide-react';

export default function ErrorState({ message }) {
  return (
    <div className="text-center py-12">
      <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
      <h3 className="text-lg font-medium text-gray-900 mb-2">Something went wrong</h3>
      <p className="text-gray-500">{message || 'Failed to load books'}</p>
    </div>
  );
}