import Link from "next/link";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <h1 className="text-xl font-bold">RWA Platform</h1>
          <nav className="flex items-center gap-4">
            <Link href="/marketplace" className="text-sm text-muted-foreground hover:text-foreground">
              Marketplace
            </Link>
            <Link href="/login" className="rounded-md bg-primary px-4 py-2 text-sm text-primary-foreground hover:bg-primary/90">
              Ingresar
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <section className="container mx-auto px-4 py-24 text-center">
          <h2 className="text-4xl font-bold tracking-tight sm:text-6xl">
            Investi en activos reales,
            <br />
            <span className="text-primary">desde cualquier lugar</span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            Accede a inversiones en inmuebles, empresas y mas a traves de tokens regulados por la CNV.
            Desde montos accesibles, con transparencia total.
          </p>
          <div className="mt-10 flex items-center justify-center gap-4">
            <Link href="/marketplace" className="rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90">
              Explorar Marketplace
            </Link>
            <Link href="/register" className="rounded-md border px-6 py-3 text-sm font-semibold hover:bg-accent">
              Crear Cuenta
            </Link>
          </div>
        </section>

        <section className="border-t bg-muted/50">
          <div className="container mx-auto grid gap-8 px-4 py-16 sm:grid-cols-3">
            <div className="text-center">
              <h3 className="text-3xl font-bold">100%</h3>
              <p className="mt-2 text-sm text-muted-foreground">Regulado por la CNV</p>
            </div>
            <div className="text-center">
              <h3 className="text-3xl font-bold">Desde USD 100</h3>
              <p className="mt-2 text-sm text-muted-foreground">Inversion minima</p>
            </div>
            <div className="text-center">
              <h3 className="text-3xl font-bold">On-chain</h3>
              <p className="mt-2 text-sm text-muted-foreground">Transparencia total</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>&copy; 2026 RWA Platform. Todos los derechos reservados.</p>
          <p className="mt-1">Regulado por la Comision Nacional de Valores (CNV) de Argentina.</p>
        </div>
      </footer>
    </div>
  );
}
