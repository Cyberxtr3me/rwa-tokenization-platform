export function Footer() {
  return (
    <footer className="border-t py-8">
      <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} RWA Platform. Todos los derechos reservados.</p>
        <p className="mt-1">
          Regulado por la Comision Nacional de Valores (CNV) de Argentina.
        </p>
      </div>
    </footer>
  );
}
