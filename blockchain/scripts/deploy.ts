import { ethers } from "hardhat";

async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("Deploying contracts with account:", deployer.address);
  console.log("Account balance:", (await ethers.provider.getBalance(deployer.address)).toString());

  // 1. Deploy ComplianceModule
  console.log("\n--- Deploying ComplianceModule ---");
  const ComplianceModule = await ethers.getContractFactory("ComplianceModule");
  const compliance = await ComplianceModule.deploy();
  await compliance.waitForDeployment();
  const complianceAddr = await compliance.getAddress();
  console.log("ComplianceModule deployed to:", complianceAddr);

  // 2. Deploy RWATokenFactory
  console.log("\n--- Deploying RWATokenFactory ---");
  const RWATokenFactory = await ethers.getContractFactory("RWATokenFactory");
  const factory = await RWATokenFactory.deploy(complianceAddr);
  await factory.waitForDeployment();
  const factoryAddr = await factory.getAddress();
  console.log("RWATokenFactory deployed to:", factoryAddr);

  // 3. Deploy DividendDistributor
  console.log("\n--- Deploying DividendDistributor ---");
  const DividendDistributor = await ethers.getContractFactory("DividendDistributor");
  const distributor = await DividendDistributor.deploy();
  await distributor.waitForDeployment();
  const distributorAddr = await distributor.getAddress();
  console.log("DividendDistributor deployed to:", distributorAddr);

  // 4. Deploy Marketplace
  console.log("\n--- Deploying Marketplace ---");
  const platformFeeBps = 250; // 2.5% fee
  const Marketplace = await ethers.getContractFactory("Marketplace");
  const marketplace = await Marketplace.deploy(complianceAddr, deployer.address, platformFeeBps);
  await marketplace.waitForDeployment();
  const marketplaceAddr = await marketplace.getAddress();
  console.log("Marketplace deployed to:", marketplaceAddr);

  // 5. Deploy SPVRegistry
  console.log("\n--- Deploying SPVRegistry ---");
  const SPVRegistry = await ethers.getContractFactory("SPVRegistry");
  const registry = await SPVRegistry.deploy();
  await registry.waitForDeployment();
  const registryAddr = await registry.getAddress();
  console.log("SPVRegistry deployed to:", registryAddr);

  // --- Configuration ---
  console.log("\n--- Post-deployment configuration ---");

  // Set up default jurisdictions on compliance module
  const jurisdictions = ["AR", "BR", "MX", "CL", "CO", "UY", "US"];
  console.log("Note: Jurisdictions must be configured per-token after deployment");

  console.log("\n=== Deployment Summary ===");
  console.log("ComplianceModule:", complianceAddr);
  console.log("RWATokenFactory: ", factoryAddr);
  console.log("DividendDistributor:", distributorAddr);
  console.log("Marketplace:     ", marketplaceAddr);
  console.log("SPVRegistry:     ", registryAddr);
  console.log("Platform Fee:    ", platformFeeBps / 100, "%");
  console.log("========================\n");

  // Return addresses for verification
  return {
    compliance: complianceAddr,
    factory: factoryAddr,
    distributor: distributorAddr,
    marketplace: marketplaceAddr,
    registry: registryAddr,
  };
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
