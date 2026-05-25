import QueryProvider from './app/providers/QueryProvider';
import AppRoutes from './routes/AppRoutes';

function App() {
  return (
    <div className="min-h-screen bg-background text-text">
      <QueryProvider>
        <AppRoutes />
      </QueryProvider>
    </div>
  );
}

export default App;