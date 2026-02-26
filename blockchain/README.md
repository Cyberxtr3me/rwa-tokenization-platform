# Smart Contracts - Plataforma de Tokenizacion RWA

## Arquitectura de Contratos

Este proyecto contiene los smart contracts para la plataforma de tokenizacion de activos del mundo real (Real World Assets).

### Contratos Principales

| Contrato | Descripcion |
|----------|-------------|
| **ComplianceModule** | Modulo de compliance KYC/AML. Gestiona whitelist de inversores, niveles de KYC, restricciones jurisdiccionales, periodos de lock-up y limites de holders |
| **RWAToken** | Token ERC-20 de seguridad que representa derechos economicos sobre un activo real. Incluye restricciones de transferencia via ComplianceModule, pausable y quemable |
| **RWATokenFactory** | Factory para desplegar nuevos tokens por proyecto. Mantiene un registro de todos los tokens desplegados y control de acceso |
| **DividendDistributor** | Distribucion automatizada de dividendos/rendimientos en stablecoins (USDC/USDT). Soporta distribuciones periodicas y por evento |
| **Marketplace** | Mercado secundario P2P para trading de tokens RWA. Order book con fees de plataforma y verificacion de compliance |
| **SPVRegistry** | Registro on-chain que vincula tokens con estructuras legales (SPV/Fideicomiso). Almacena hashes IPFS de documentos legales |

### Flujo del Sistema

```
1. ComplianceModule: Se verifican inversores (KYC/AML)
2. RWATokenFactory: Se despliega un nuevo token para el proyecto
3. SPVRegistry: Se registra la entidad legal vinculada al token
4. RWAToken: Se mintean tokens y se distribuyen a inversores
5. DividendDistributor: Se distribuyen rendimientos periodicamente
6. Marketplace: Los inversores pueden comerciar tokens en mercado secundario
```

### Cadenas Soportadas

- **Polygon** (principal) - Bajo costo de gas, alta velocidad
- **Ethereum** (secundaria) - Mayor seguridad y liquidez

## Requisitos Previos

- Node.js >= 18
- npm o yarn

## Instalacion

```bash
cd blockchain
npm install
```

## Compilacion

```bash
npm run compile
```

## Tests

```bash
npm run test
```

## Despliegue

### Red Local

```bash
# Terminal 1: Iniciar nodo local
npm run node

# Terminal 2: Desplegar
npm run deploy:local
```

### Polygon Mumbai (Testnet)

```bash
# Configurar .env con las claves
cp .env.example .env
# Editar .env con tu PRIVATE_KEY y MUMBAI_RPC_URL

npm run deploy:mumbai
```

### Polygon Mainnet

```bash
npm run deploy:polygon
```

## Estructura del Proyecto

```
blockchain/
  contracts/
    ComplianceModule.sol    # Modulo KYC/AML y restricciones
    RWAToken.sol            # Token ERC-20 de seguridad
    RWATokenFactory.sol     # Factory de tokens por proyecto
    DividendDistributor.sol # Distribucion de dividendos
    Marketplace.sol         # Mercado secundario P2P
    SPVRegistry.sol         # Registro de entidades legales
  scripts/
    deploy.ts               # Script de despliegue completo
  test/
    RWAToken.test.ts        # Suite de tests completa
  hardhat.config.ts         # Configuracion de Hardhat
  package.json
  tsconfig.json
  .env.example
```

## Seguridad

- Todos los contratos usan OpenZeppelin como base
- Control de acceso basado en roles (AccessControl)
- Proteccion contra reentrancy (ReentrancyGuard)
- SafeERC20 para transferencias seguras de tokens
- Compliance checks en cada transferencia
- Pausable para emergencias

## Modelo de Fees

- Fee de plataforma configurable (default 2.5%, maximo 5%)
- Fees cobrados en el Marketplace sobre cada operacion
- Fee collector configurable por el admin

## Licencia

MIT
