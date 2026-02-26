# Stack Tecnologico - Plataforma RWA Tokenization

## Resumen del Stack

| Capa | Tecnologia | Justificacion |
|------|-----------|---------------|
| Frontend | Next.js 14+ | SSR, App Router, React Server Components |
| UI Components | shadcn/ui + TailwindCSS | Componentes accesibles, customizables |
| Backend | NestJS | Modular, TypeScript nativo, enterprise-grade |
| Base de Datos | PostgreSQL | ACID compliance, JSON support, madurez |
| ORM | Prisma | Type-safe, migraciones, excelente DX |
| Auth | Clerk | SSO, MFA, user management, compliance-ready |
| Blockchain | Polygon + Ethereum | Bajo gas (Polygon), seguridad (Ethereum) |
| Smart Contracts | Solidity + Hardhat | Estándar de la industria, tooling maduro |
| Web3 Integration | ethers.js + wagmi | Libraries probadas para interaccion blockchain |
| Pagos Fiat | MercadoPago + Stripe | Cobertura LATAM + global |
| KYC/AML | Sumsub | Verificacion de identidad automatizada |
| Storage | AWS S3 | Escalable, economico, CDN integrado |
| Docs On-chain | IPFS via Pinata | Inmutabilidad de documentos legales |
| Cache | Redis | Sesiones, rate limiting, cache de queries |
| Cola de Mensajes | BullMQ | Jobs asincronos (emails, KYC, dividendos) |
| Email | SendGrid | Emails transaccionales, templates |
| Monitoreo | Datadog | APM, logs, metricas, alertas |
| CI/CD | GitHub Actions | Integrado con el repo, workflows flexibles |
| Hosting | AWS (EKS) | Kubernetes managed, escalable |
| CDN | CloudFront | Distribucion global de assets |

---

## Detalle por Capa

### Frontend - Next.js 14+

**Por que Next.js:**
- Server-Side Rendering (SSR) para SEO del marketplace
- App Router con React Server Components para performance
- API Routes para BFF (Backend For Frontend)
- Middleware para auth y redirects
- Image optimization built-in
- Incremental Static Regeneration para paginas de proyectos

**Dependencias principales:**
```json
{
  "next": "^14.0.0",
  "react": "^18.0.0",
  "typescript": "^5.3.0",
  "tailwindcss": "^3.4.0",
  "@radix-ui/react-*": "latest",
  "class-variance-authority": "latest",
  "wagmi": "^2.0.0",
  "viem": "^2.0.0",
  "@tanstack/react-query": "^5.0.0",
  "react-hook-form": "^7.0.0",
  "zod": "^3.22.0",
  "recharts": "^2.10.0",
  "date-fns": "^3.0.0"
}
```

### Backend - NestJS

**Por que NestJS:**
- Arquitectura modular con inyeccion de dependencias
- TypeScript first-class
- Decoradores para validacion, auth, roles
- Swagger/OpenAPI auto-generado
- Guards, Interceptors, Pipes built-in
- Ideal para aplicaciones enterprise reguladas

**Estructura de modulos:**
- Cada dominio es un modulo independiente
- Shared module para servicios comunes
- Config module centralizado
- Health checks y readiness probes

### Base de Datos - PostgreSQL

**Por que PostgreSQL:**
- ACID compliance (critico para transacciones financieras)
- Soporte JSON/JSONB para datos semi-estructurados
- Row-Level Security (RLS) para multi-tenancy
- Extensiones: pgcrypto (encriptacion), pg_trgm (busqueda)
- Madurez y comunidad activa
- Excelente soporte en todos los cloud providers

**Prisma como ORM:**
- Genera tipos TypeScript desde el schema
- Migraciones versionadas y reproducibles
- Query builder type-safe
- Prisma Studio para debugging
- Connection pooling con PgBouncer en produccion

### Blockchain - Polygon

**Por que Polygon como cadena principal:**
- Gas fees de ~$0.01 vs ~$5-50 en Ethereum
- Finalidad rapida (~2 segundos)
- Compatibilidad EVM completa
- Bridge a Ethereum para liquidez
- Adoptado por grandes empresas (Starbucks, Nike, Reddit)

**Ethereum como cadena secundaria:**
- Mayor seguridad y descentralizacion
- Necesario para inversores institucionales
- Bridge disponible via Polygon PoS

### Integracion de Pagos

**MercadoPago (LATAM):**
- Transferencias bancarias en Argentina, Brasil, Mexico
- QR code payments
- Split payments para distribucion
- Webhook para confirmaciones

**Stripe (Global):**
- Tarjetas de credito/debito internacionales
- Wire transfers
- Stripe Connect para payouts
- Compliance PCI DSS built-in

### KYC/AML - Sumsub

**Capacidades:**
- Verificacion de documento de identidad (AI-powered)
- Liveness check (prueba de vida)
- Screening PEP y sanciones
- Monitoreo continuo
- Cobertura de 220+ paises
- SDK embeddable en la plataforma
- Webhooks para actualizacion de estado
- Dashboard para compliance officers

---

## Decisiones de Diseno Clave

### 1. Custodial vs Non-Custodial Wallets

**Decision:** Modelo hibrido
- Wallets custodiadas para usuarios retail (simplicidad)
- Soporte para wallets externas (MetaMask, etc.) para usuarios avanzados
- Las wallets custodiadas se generan con un servicio como Fireblocks o Dfns

### 2. On-ramp Fiat a Crypto

**Decision:** La plataforma maneja la conversion
- Usuario paga en pesos/dolares via MercadoPago o Stripe
- Backend convierte a stablecoin (USDC) via OTC o exchange API
- Tokens se mintean y transfieren al usuario
- El usuario no necesita saber de crypto para invertir

### 3. Datos On-chain vs Off-chain

| Dato | Ubicacion | Razon |
|------|-----------|-------|
| Balances de tokens | On-chain | Transparencia, inmutabilidad |
| Distribuciones de dividendos | On-chain | Verificable, automatizado |
| Datos personales (KYC) | Off-chain (DB) | Privacidad, GDPR |
| Documentos legales | IPFS (hash on-chain) | Inmutabilidad + accesibilidad |
| Historial de precios | Off-chain (DB) | Performance, queries |
| Ordenes de trading | On-chain | Transparencia |
| Notificaciones | Off-chain (DB) | No necesita blockchain |

### 4. Arquitectura de Microservicios vs Monolito

**Decision:** Monolito modular (MVP) → Microservicios (Scale)
- MVP: NestJS monolito con modulos bien separados
- Post-MVP: Extraer servicios criticos (pagos, blockchain, KYC)
- Comunicacion via colas de mensajes (BullMQ → RabbitMQ/Kafka)
