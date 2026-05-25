import Navbar from "../../../shared/components/layout/Navbar";
import Container from "../../../shared/components/layout/Container";

function BooksPage() {
  return (
    <>
      <Navbar />

      <main className="py-10">
        <Container>
          <div className="space-y-4">
            <h2 className="text-3xl font-bold">
              Books Dashboard
            </h2>

            <p className="text-gray-600">
              Manage your books efficiently.
            </p>
          </div>
        </Container>
      </main>
    </>
  );
}

export default BooksPage;