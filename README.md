# Plataforma de Tokenizacion de Activos del Mundo Real (RWA)

Plataforma regulada para la tokenizacion de derechos economicos sobre activos del mundo real. Permite a propietarios de activos obtener financiamiento alternativo y a inversores acceder a mercados antes inaccesibles, todo bajo marco regulatorio de la CNV.

---

## Estructura del Proyecto

```
rwa-tokenization-project/
│
├── docs/                          # Documentacion del proyecto
│   ├── business-analysis.md       # Analisis de negocio (SWOT, revenue, GTM)
│   ├── product-roadmap.md         # Roadmap de producto y user stories
│   ├── architecture.md            # Arquitectura del sistema
│   ├── tech-stack.md              # Stack tecnologico y justificaciones
│   ├── api-spec.md                # Especificacion API REST completa
│   └── legal-compliance-framework.md  # Marco legal y compliance
│
├── blockchain/                    # Smart Contracts (Solidity)
│   ├── contracts/
│   │   ├── ComplianceModule.sol   # KYC/AML y restricciones de transferencia
│   │   ├── RWAToken.sol           # Token ERC-20 de seguridad
│   │   ├── RWATokenFactory.sol    # Factory para desplegar tokens por proyecto
│   │   ├── DividendDistributor.sol # Distribucion automatizada de rendimientos
│   │   ├── Marketplace.sol        # Mercado secundario P2P
│   │   └── SPVRegistry.sol        # Registro on-chain de entidades legales
│   ├── scripts/
│   │   └── deploy.ts              # Script de despliegue
│   ├── test/
│   │   └── RWAToken.test.ts       # Suite de tests
│   ├── hardhat.config.ts
│   └── package.json
│
└── platform/                      # Aplicacion Web (Next.js + NestJS)
    └── prisma/
        └── schema.prisma          # Schema de base de datos (20+ modelos)
```

---

## Que es la Tokenizacion de RWA?

La tokenizacion de activos del mundo real NO es vender un NFT. Es representar **derechos economicos** sobre activos reales a traves de tokens en blockchain. Esto permite:

- **Fraccionamiento:** Un edificio de USD 2M se divide en 2,000 tokens de USD 1,000
- **Accesibilidad:** Inversiones desde montos bajos en activos antes exclusivos
- **Transparencia:** Rendimientos, gastos y operaciones verificables on-chain
- **Liquidez:** Mercado secundario para comprar/vender participaciones
- **Seguridad juridica:** Estructura de fideicomiso + regulacion CNV

### Tipos de Activos Tokenizables

| Tipo | Ejemplo | Derecho Economico |
|------|---------|-------------------|
| Inmobiliario | Edificio de departamentos | Venta futura / Alquileres |
| Empresas | PyME en expansion | Participacion en ganancias |
| Deuda | Pagares, bonos corporativos | Renta fija |
| Deportes | Derechos economicos de jugadores | % del pase |
| Infraestructura | Parque solar | Revenue sharing |

### Flujo de Tokenizacion

```
1. Cliente llega con un activo y modelo de negocio rentable
2. Se analiza el activo (titularidad, estado legal, valuacion)
3. Se define el derecho economico a tokenizar
4. Se estructura juridicamente (fideicomiso/SPV)
5. Se registra ante la CNV (oferta publica o privada)
6. Se despliega el token en blockchain (Polygon)
7. Onboarding de inversores (KYC/AML)
8. Comercializacion en el marketplace
9. Operacion: distribucion de rendimientos
```

---

## Stack Tecnologico

| Componente | Tecnologia |
|------------|-----------|
| Frontend | Next.js 14, TypeScript, TailwindCSS, shadcn/ui |
| Backend | NestJS, TypeScript |
| Base de Datos | PostgreSQL + Prisma ORM |
| Blockchain | Polygon (principal), Solidity, Hardhat |
| Auth | Clerk |
| KYC/AML | Sumsub |
| Pagos | MercadoPago (LATAM) + Stripe (Global) |
| Storage | AWS S3 + IPFS (documentos legales) |

---

## Comenzar

### Smart Contracts

```bash
cd blockchain
npm install
npm run compile
npm run test
npm run deploy:local  # Requiere: npm run node en otra terminal
```

### Plataforma (pendiente de implementacion)

```bash
cd platform
npm install
npx prisma generate
npx prisma db push
npm run dev
```

---

## Documentacion

- **[Analisis de Negocio](docs/business-analysis.md)** - SWOT, modelo de revenue, analisis competitivo, proyecciones financieras
- **[Roadmap de Producto](docs/product-roadmap.md)** - 4 fases, user stories, KPIs, composicion de equipo
- **[Arquitectura](docs/architecture.md)** - Diagrama de sistema, flujos principales, seguridad
- **[Stack Tecnologico](docs/tech-stack.md)** - Decisiones tecnologicas con justificaciones
- **[API REST](docs/api-spec.md)** - 80+ endpoints, modelos, paginacion, WebSocket events
- **[Marco Legal](docs/legal-compliance-framework.md)** - Regulacion CNV, KYC/AML, proteccion al inversor
- **[Smart Contracts](blockchain/README.md)** - 6 contratos, despliegue, seguridad

---

## Fases del Proyecto

| Fase | Periodo | Objetivo |
|------|---------|----------|
| **MVP** | Meses 1-3 | Marketplace basico, un tipo de activo (inmobiliario), KYC, inversiones |
| **Growth** | Meses 3-6 | Multi-activo, mercado secundario, dividendos automaticos, app movil |
| **Scale** | Meses 6-12 | Expansion regional, herramientas institucionales, compliance automatizado |
| **Ecosystem** | Meses 12-18 | DeFi, cross-chain, white-label, IA para riesgo |

---

## Licencia

Propietario. Todos los derechos reservados.
