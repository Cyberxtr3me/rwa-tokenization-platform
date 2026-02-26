import { expect } from "chai";
import { ethers } from "hardhat";
import { SignerWithAddress } from "@nomicfoundation/hardhat-ethers/signers";

describe("RWA Tokenization Platform", function () {
  let owner: SignerWithAddress;
  let investor1: SignerWithAddress;
  let investor2: SignerWithAddress;
  let admin: SignerWithAddress;

  let compliance: any;
  let factory: any;
  let distributor: any;
  let marketplace: any;
  let registry: any;

  beforeEach(async function () {
    [owner, investor1, investor2, admin] = await ethers.getSigners();

    // Deploy ComplianceModule
    const ComplianceModule = await ethers.getContractFactory("ComplianceModule");
    compliance = await ComplianceModule.deploy();

    // Deploy Factory
    const RWATokenFactory = await ethers.getContractFactory("RWATokenFactory");
    factory = await RWATokenFactory.deploy(await compliance.getAddress());

    // Deploy DividendDistributor
    const DividendDistributor = await ethers.getContractFactory("DividendDistributor");
    distributor = await DividendDistributor.deploy();

    // Deploy Marketplace
    const Marketplace = await ethers.getContractFactory("Marketplace");
    marketplace = await Marketplace.deploy(
      await compliance.getAddress(),
      owner.address,
      250 // 2.5% fee
    );

    // Deploy SPVRegistry
    const SPVRegistry = await ethers.getContractFactory("SPVRegistry");
    registry = await SPVRegistry.deploy();
  });

  describe("ComplianceModule", function () {
    it("should whitelist an investor", async function () {
      await compliance.whitelistInvestor(investor1.address, 2, "AR");
      const info = await compliance.investors(investor1.address);
      expect(info.isWhitelisted).to.be.true;
      expect(info.kycLevel).to.equal(2);
      expect(info.jurisdiction).to.equal("AR");
    });

    it("should remove an investor from whitelist", async function () {
      await compliance.whitelistInvestor(investor1.address, 1, "AR");
      await compliance.removeInvestor(investor1.address);
      const info = await compliance.investors(investor1.address);
      expect(info.isWhitelisted).to.be.false;
    });

    it("should batch whitelist investors", async function () {
      await compliance.batchWhitelist(
        [investor1.address, investor2.address],
        [2, 3],
        ["AR", "BR"]
      );
      const info1 = await compliance.investors(investor1.address);
      const info2 = await compliance.investors(investor2.address);
      expect(info1.isWhitelisted).to.be.true;
      expect(info2.kycLevel).to.equal(3);
    });

    it("should set lock-up period", async function () {
      await compliance.whitelistInvestor(investor1.address, 1, "AR");
      const lockUpTime = Math.floor(Date.now() / 1000) + 86400 * 30; // 30 days
      await compliance.setLockUp(investor1.address, lockUpTime);
      const info = await compliance.investors(investor1.address);
      expect(info.lockUpEndTime).to.equal(lockUpTime);
    });

    it("should reject non-compliance-officer calls", async function () {
      await expect(
        compliance.connect(investor1).whitelistInvestor(investor2.address, 1, "AR")
      ).to.be.reverted;
    });
  });

  describe("RWATokenFactory", function () {
    it("should deploy a new token", async function () {
      const tx = await factory.deployToken(
        "Torre Palermo",
        "TPAL",
        ethers.parseEther("1000000"),
        "PROJ-001",
        "REAL_ESTATE",
        "SALE_PARTICIPATION",
        owner.address
      );

      const receipt = await tx.wait();
      const tokenAddr = await factory.projectTokens("PROJ-001");
      expect(tokenAddr).to.not.equal(ethers.ZeroAddress);
      expect(await factory.getDeployedTokenCount()).to.equal(1);
    });

    it("should prevent duplicate project IDs", async function () {
      await factory.deployToken(
        "Torre Palermo",
        "TPAL",
        ethers.parseEther("1000000"),
        "PROJ-001",
        "REAL_ESTATE",
        "SALE_PARTICIPATION",
        owner.address
      );

      await expect(
        factory.deployToken(
          "Torre Palermo 2",
          "TPAL2",
          ethers.parseEther("500000"),
          "PROJ-001",
          "REAL_ESTATE",
          "RENTAL_INCOME",
          owner.address
        )
      ).to.be.revertedWith("Project token already exists");
    });

    it("should return paginated tokens", async function () {
      for (let i = 0; i < 5; i++) {
        await factory.deployToken(
          `Project ${i}`, `PRJ${i}`,
          ethers.parseEther("100000"),
          `PROJ-${i}`, "REAL_ESTATE", "SALE_PARTICIPATION",
          owner.address
        );
      }

      const page = await factory.getDeployedTokensPaginated(1, 3);
      expect(page.length).to.equal(3);
    });
  });

  describe("RWAToken", function () {
    let token: any;

    beforeEach(async function () {
      // Whitelist investors
      await compliance.whitelistInvestor(investor1.address, 2, "AR");
      await compliance.whitelistInvestor(investor2.address, 2, "AR");

      // Set up jurisdiction for the token (we'll get the address after deploy)
      await factory.deployToken(
        "Torre Palermo",
        "TPAL",
        ethers.parseEther("1000000"),
        "PROJ-001",
        "REAL_ESTATE",
        "SALE_PARTICIPATION",
        owner.address
      );

      const tokenAddr = await factory.projectTokens("PROJ-001");
      token = await ethers.getContractAt("RWAToken", tokenAddr);

      // Set jurisdiction for this token
      await compliance.setJurisdiction(tokenAddr, "AR", true);
    });

    it("should mint tokens to whitelisted investors", async function () {
      await token.mint(investor1.address, ethers.parseEther("1000"));
      expect(await token.balanceOf(investor1.address)).to.equal(ethers.parseEther("1000"));
    });

    it("should reject minting beyond max supply", async function () {
      await expect(
        token.mint(investor1.address, ethers.parseEther("1000001"))
      ).to.be.revertedWith("Exceeds max supply");
    });

    it("should allow transfers between whitelisted users", async function () {
      await token.mint(investor1.address, ethers.parseEther("1000"));
      await token.connect(investor1).transfer(investor2.address, ethers.parseEther("500"));
      expect(await token.balanceOf(investor2.address)).to.equal(ethers.parseEther("500"));
    });

    it("should reject transfers to non-whitelisted users", async function () {
      await token.mint(investor1.address, ethers.parseEther("1000"));
      await expect(
        token.connect(investor1).transfer(admin.address, ethers.parseEther("100"))
      ).to.be.revertedWith("Transfer not compliant");
    });

    it("should allow pausing and unpausing", async function () {
      await token.mint(investor1.address, ethers.parseEther("1000"));
      await token.pause();

      await expect(
        token.connect(investor1).transfer(investor2.address, ethers.parseEther("100"))
      ).to.be.reverted;

      await token.unpause();
      await token.connect(investor1).transfer(investor2.address, ethers.parseEther("100"));
      expect(await token.balanceOf(investor2.address)).to.equal(ethers.parseEther("100"));
    });

    it("should return correct metadata", async function () {
      const metadata = await token.tokenMetadata();
      expect(metadata._projectId).to.equal("PROJ-001");
      expect(metadata._assetType).to.equal("REAL_ESTATE");
      expect(metadata._economicRightType).to.equal("SALE_PARTICIPATION");
    });

    it("should update whitepaper URI", async function () {
      await token.setWhitepaperURI("ipfs://QmExampleHash123");
      expect(await token.whitepaperURI()).to.equal("ipfs://QmExampleHash123");
    });
  });

  describe("SPVRegistry", function () {
    let tokenAddr: string;

    beforeEach(async function () {
      await factory.deployToken(
        "Torre Palermo", "TPAL",
        ethers.parseEther("1000000"),
        "PROJ-001", "REAL_ESTATE", "SALE_PARTICIPATION",
        owner.address
      );
      tokenAddr = await factory.projectTokens("PROJ-001");
    });

    it("should register a legal entity", async function () {
      await registry.registerEntity(
        tokenAddr,
        "Fideicomiso Torre Palermo",
        "FIDEICOMISO",
        "AR",
        "30-12345678-9",
        admin.address
      );

      const entity = await registry.entities(tokenAddr);
      expect(entity.entityName).to.equal("Fideicomiso Torre Palermo");
      expect(entity.active).to.be.true;
    });

    it("should add documents", async function () {
      await registry.registerEntity(
        tokenAddr, "Fideicomiso Torre Palermo", "FIDEICOMISO",
        "AR", "30-12345678-9", admin.address
      );

      await registry.addDocument(tokenAddr, "QmHash1", "CONTRATO_FIDEICOMISO");
      await registry.addDocument(tokenAddr, "QmHash2", "ESCRITURA_LOTE");

      const docs = await registry.getDocuments(tokenAddr);
      expect(docs.length).to.equal(2);
    });

    it("should maintain audit trail", async function () {
      await registry.registerEntity(
        tokenAddr, "Fideicomiso Torre Palermo", "FIDEICOMISO",
        "AR", "30-12345678-9", admin.address
      );

      const trail = await registry.getAuditTrail(tokenAddr);
      expect(trail.length).to.equal(1);
      expect(trail[0].action).to.equal("REGISTER");
    });

    it("should change administrator", async function () {
      await registry.registerEntity(
        tokenAddr, "Fideicomiso Torre Palermo", "FIDEICOMISO",
        "AR", "30-12345678-9", admin.address
      );

      await registry.changeAdministrator(tokenAddr, investor1.address);
      const entity = await registry.entities(tokenAddr);
      expect(entity.administrator).to.equal(investor1.address);
    });
  });

  describe("Marketplace", function () {
    it("should set platform fee", async function () {
      expect(await marketplace.platformFeeBps()).to.equal(250);
      await marketplace.setPlatformFee(300);
      expect(await marketplace.platformFeeBps()).to.equal(300);
    });

    it("should reject fee above maximum", async function () {
      await expect(marketplace.setPlatformFee(600)).to.be.revertedWith("Fee too high");
    });

    it("should list and delist tokens", async function () {
      const tokenAddr = ethers.Wallet.createRandom().address;
      await marketplace.listToken(tokenAddr, true);
      expect(await marketplace.listedTokens(tokenAddr)).to.be.true;

      await marketplace.listToken(tokenAddr, false);
      expect(await marketplace.listedTokens(tokenAddr)).to.be.false;
    });
  });
});
