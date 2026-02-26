export const CHAIN_IDS = {
  polygon: 137,
  mumbai: 80001,
  localhost: 31337,
} as const;

export const CONTRACT_ADDRESSES = {
  [CHAIN_IDS.polygon]: {
    complianceModule: "" as `0x${string}`,
    tokenFactory: "" as `0x${string}`,
    dividendDistributor: "" as `0x${string}`,
    marketplace: "" as `0x${string}`,
    spvRegistry: "" as `0x${string}`,
    usdc: "0x2791Bca1f2de4661ED88A30C99A7a9449Aa84174" as `0x${string}`,
    usdt: "0xc2132D05D31c914a87C6611C10748AEb04B58e8F" as `0x${string}`,
  },
  [CHAIN_IDS.mumbai]: {
    complianceModule: "" as `0x${string}`,
    tokenFactory: "" as `0x${string}`,
    dividendDistributor: "" as `0x${string}`,
    marketplace: "" as `0x${string}`,
    spvRegistry: "" as `0x${string}`,
    usdc: "" as `0x${string}`,
    usdt: "" as `0x${string}`,
  },
  [CHAIN_IDS.localhost]: {
    complianceModule: "" as `0x${string}`,
    tokenFactory: "" as `0x${string}`,
    dividendDistributor: "" as `0x${string}`,
    marketplace: "" as `0x${string}`,
    spvRegistry: "" as `0x${string}`,
    usdc: "" as `0x${string}`,
    usdt: "" as `0x${string}`,
  },
} as const;
