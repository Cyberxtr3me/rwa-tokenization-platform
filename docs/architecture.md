# Arquitectura del Sistema - Plataforma RWA Tokenization

## Vision General

Plataforma de tokenizacion de activos del mundo real que permite a propietarios de activos representar digitalmente derechos economicos a traves de tokens en blockchain, y a inversores acceder a estos activos de forma fraccionada.

---

## Diagrama de Arquitectura de Alto Nivel

```
                    ┌─────────────────────────────────┐
                    │         USUARIOS                 │
                    │  Inversores / Propietarios /     │
                    │  Administradores                 │
                    └──────────────┬──────────────────┘
                                   │
                    ┌──────────────▼──────────────────┐
                    │      CDN / Load Balancer         │
                    │         (CloudFlare)             │
                    └──────────────┬──────────────────┘
                                   │
              ┌────────────────────┼────────────────────┐
              │                    │                     │
   ┌──────────▼─────────┐  ┌──────▼───────┐  ┌─────────▼────────┐
   │   Frontend (Next.js)│  │  API Gateway │  │  WebSocket Server│
   │   App Router / SSR  │  │   (Express)  │  │  (Notificaciones)│
   └──────────┬─────────┘  └──────┬───────┘  └─────────┬────────┘
              │                    │                     │
              └────────────────────┼─────────────────────┘
                                   │
        ┌──────────────────────────┼──────────────────────────┐
        │                          │                           │
   ┌────▼────┐  ┌─────────────────▼────────────┐  ┌──────────▼──────────┐
   │ Auth    │  │     Backend API (NestJS)      │  │  Blockchain Service │
   │ (Clerk) │  │  - Proyectos                  │  │  - ethers.js        │
   │         │  │  - Usuarios                   │  │  - Token mgmt       │
   └────┬────┘  │  - Inversiones                │  │  - Dividends        │
        │       │  - Marketplace                │  │  - Events listener  │
        │       │  - Admin                      │  └──────────┬──────────┘
        │       │  - Compliance                 │             │
        │       └─────────────┬─────────────────┘             │
        │                     │                                │
   ┌────▼─────────────────────▼───────┐              ┌────────▼─────────┐
   │         PostgreSQL               │              │   Polygon/ETH    │
   │  (Prisma ORM)                    │              │   Blockchain     │
   │  - Users, Projects, Tokens       │              │   Smart Contracts│
   │  - Investments, KYC              │              └──────────────────┘
   │  - Transactions, Audit logs      │
   └──────────────┬───────────────────┘
                  │
   ┌──────────────▼───────────────────┐
   │       Servicios Externos         │
   │  - S3 (documentos)              │
   │  - MercadoPago/Stripe (pagos)   │
   │  - Sumsub/Onfido (KYC)         │
   │  - SendGrid (emails)            │
   │  - IPFS (docs legales on-chain) │
   └──────────────────────────────────┘
```

---

## Capas del Sistema

### 1. Capa de Presentacion (Frontend)

**Tecnologia:** Next.js 14+ con App Router, TypeScript, TailwindCSS, shadcn/ui

**Modulos principales:**

| Modulo | Ruta | Descripcion |
|--------|------|-------------|
| Landing | `/` | Pagina publica, informacion de la plataforma |
| Marketplace | `/marketplace` | Listado de proyectos tokenizados |
| Proyecto | `/marketplace/[id]` | Detalle de proyecto, white paper, invertir |
| Dashboard Inversor | `/dashboard` | Portfolio, rendimientos, historial |
| Portal Propietario | `/owner` | Gestionar proyectos, ver metricas |
| Panel Admin | `/admin` | Aprobar proyectos, compliance, reportes |
| Onboarding | `/onboarding` | KYC/AML, verificacion de identidad |
| Mercado Secundario | `/trading` | P2P trading de tokens |
| Auth | `/auth/*` | Login, registro, recuperacion |

### 2. Capa de Aplicacion (Backend API)

**Tecnologia:** NestJS con TypeScript

**Modulos API:**

```
src/
  modules/
    auth/           # Autenticacion, sesiones, JWT
    users/          # Gestion de usuarios y perfiles
    kyc/            # Verificacion KYC/AML
    projects/       # CRUD de proyectos tokenizados
    tokens/         # Gestion de tokens (mint, burn, transfer)
    investments/    # Procesamiento de inversiones
    dividends/      # Distribucion de rendimientos
    marketplace/    # Mercado secundario
    payments/       # Procesamiento de pagos fiat
    documents/      # Gestion de documentos legales
    notifications/  # Emails, push, in-app
    admin/          # Panel administrativo
    compliance/     # Motor de compliance
    reports/        # Reportes financieros y regulatorios
    audit/          # Logs de auditoria
```

### 3. Capa de Datos

**Tecnologia:** PostgreSQL con Prisma ORM

**Entidades principales:**

- **Users** - Inversores, propietarios, administradores
- **KycVerifications** - Datos de verificacion KYC/AML
- **Projects** - Proyectos tokenizados
- **Tokens** - Tokens desplegados en blockchain
- **Investments** - Inversiones realizadas
- **Dividends** - Distribuciones de rendimientos
- **Orders** - Ordenes de mercado secundario
- **Documents** - Documentos legales
- **Transactions** - Historial de transacciones
- **AuditLogs** - Trail de auditoria completo

### 4. Capa Blockchain

**Tecnologia:** Solidity, ethers.js, Polygon/Ethereum

**Componentes:**
- Smart Contracts (ver `/blockchain/`)
- Event Listener Service (escucha eventos on-chain)
- Transaction Manager (firma y envio de transacciones)
- Gas Price Oracle (optimizacion de gas)

### 5. Servicios Externos

| Servicio | Proposito | Alternativas |
|----------|-----------|-------------|
| Clerk | Autenticacion | NextAuth.js, Auth0 |
| Sumsub | KYC/AML verification | Onfido, Jumio |
| MercadoPago | Pagos fiat (LATAM) | Stripe |
| AWS S3 | Almacenamiento de archivos | Cloudinary, MinIO |
| IPFS/Pinata | Documentos legales on-chain | Arweave |
| SendGrid | Emails transaccionales | Resend, AWS SES |
| The Graph | Indexacion blockchain | Custom indexer |

---

## Flujos Principales

### Flujo 1: Tokenizacion de un Activo

```
1. Propietario se registra y completa KYC
2. Propietario crea proyecto (datos del activo, documentos)
3. Admin revisa y aprueba el proyecto
4. Sistema despliega smart contract (RWATokenFactory)
5. Se registra entidad legal en SPVRegistry
6. Se configura compliance (jurisdicciones, KYC level)
7. Se mintean tokens iniciales
8. Proyecto se publica en el marketplace
```

### Flujo 2: Inversion en un Token

```
1. Inversor se registra y completa KYC
2. Inversor navega el marketplace
3. Selecciona proyecto y monto a invertir
4. Paga con stablecoin o fiat (MercadoPago)
5. Si paga fiat: plataforma convierte a stablecoin
6. Tokens se transfieren al wallet del inversor
7. Inversor ve tokens en su dashboard
```

### Flujo 3: Distribucion de Rendimientos

```
1. Administrador del fideicomiso reporta ingresos
2. Se calcula distribucion pro-rata
3. Se snapshot balances de todos los holders
4. Se depositan stablecoins en DividendDistributor
5. Cada holder puede reclamar su parte (claim)
6. Notificacion a todos los holders
```

### Flujo 4: Trading Secundario

```
1. Vendedor crea orden de venta (precio + cantidad)
2. Tokens se envian a escrow (Marketplace contract)
3. Comprador ve la orden y la llena
4. Comprador paga, vendedor recibe (menos fee)
5. Tokens se transfieren al comprador
6. Compliance verificado en cada paso
```

---

## Seguridad

### Autenticacion y Autorizacion
- JWT + refresh tokens
- RBAC (Role-Based Access Control): Inversor, Propietario, Admin, SuperAdmin
- 2FA obligatorio para operaciones criticas
- Rate limiting por IP y por usuario

### Datos
- Encriptacion en transito (TLS 1.3)
- Encriptacion en reposo (AES-256)
- PII (Personally Identifiable Information) encriptada en DB
- Backups automaticos con encriptacion

### Blockchain
- Multisig para operaciones administrativas criticas
- Timelock en cambios de parametros del contrato
- Pausable para emergencias
- Audit trail completo on-chain

### Compliance
- Verificacion KYC/AML en onboarding
- Monitoreo continuo de transacciones
- Reportes automaticos a UIF (Argentina)
- Screening de PEP y listas de sanciones

---

## Infraestructura y Despliegue

```
Produccion:
  - AWS / GCP
  - Kubernetes (EKS/GKE) para microservicios
  - RDS PostgreSQL (Multi-AZ)
  - ElastiCache Redis (sesiones, cache)
  - S3 + CloudFront (archivos estaticos)
  - CloudWatch / Datadog (monitoreo)
  - GitHub Actions (CI/CD)

Staging:
  - Replica de produccion a menor escala
  - Polygon Mumbai (testnet)

Desarrollo:
  - Docker Compose local
  - Hardhat local node
```

---

## Escalabilidad

- **Horizontal:** Servicios stateless detras de load balancer
- **Base de datos:** Read replicas, connection pooling, particionamiento por fecha
- **Cache:** Redis para queries frecuentes (listados, precios)
- **Blockchain:** Indexacion via The Graph para queries rapidas
- **Archivos:** S3 con CDN para documentos
- **Colas:** Bull/BullMQ para procesamiento asincrono (KYC, emails, dividendos)

---

## Estimacion de Sprints (MVP)

| Sprint | Duracion | Entregable |
|--------|----------|------------|
| 1 | 2 semanas | Setup proyecto, auth, DB schema, modelos base |
| 2 | 2 semanas | CRUD proyectos, subida de documentos, admin basico |
| 3 | 2 semanas | Smart contracts deployment, integracion blockchain |
| 4 | 2 semanas | Marketplace frontend, listado de proyectos |
| 5 | 2 semanas | Flujo de inversion, pagos, KYC basico |
| 6 | 2 semanas | Dashboard inversor, distribucion de dividendos |
| **Total MVP** | **12 semanas** | **Plataforma funcional end-to-end** |
