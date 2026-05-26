import { BookOpen } from "lucide-react";

function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center p-4 bg-gray-100 rounded-full mb-4">
            <BookOpen className="w-16 h-16 text-gray-400" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">404</h1>
          <p className="text-xl text-gray-600 font-medium">Book Not Found</p>
        </div>
        
        <p className="text-gray-500 text-center mb-6">
          Sorry, the book you are looking for could not be found or has been deleted.
        </p>
        
        <div className="flex justify-center">
          <button
            onClick={() => window.history.back()}
            className="bg-primary text-white px-6 py-2.5 rounded-lg hover:bg-primary-dark transition-colors font-medium"
          >
            Go Back
          </button>
        </div>
      </div>
    </div>
  );
}

export default NotFound;