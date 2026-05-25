import Container from "./Container";

function Navbar() {
  return (
    <header className="border-b border-gray-200 py-4">
      <Container>
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">
            Book Management System
          </h1>

          <p className="text-sm text-gray-500">
            Nexgensis Assignment
          </p>
        </div>
      </Container>
    </header>
  );
}

export default Navbar;