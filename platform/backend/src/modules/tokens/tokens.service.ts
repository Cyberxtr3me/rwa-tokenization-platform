import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class TokensService {
  private readonly logger = new Logger(TokensService.name);

  constructor(
    private prisma: PrismaService,
    private config: ConfigService,
  ) {}

  async findByProject(projectId: string) {
    const token = await this.prisma.token.findUnique({ where: { projectId } });
    if (!token) throw new NotFoundException('Token no encontrado para este proyecto');
    return token;
  }

  async findByContract(contractAddress: string) {
    const token = await this.prisma.token.findUnique({ where: { contractAddress } });
    if (!token) throw new NotFoundException('Token no encontrado');
    return token;
  }

  async deployToken(projectId: string, data: { name: string; symbol: string; maxSupply: number; priceUsd: number }) {
    this.logger.log(`Deploying token for project ${projectId}: ${data.symbol}`);

    // In production, this would interact with the blockchain via ethers.js
    // const rpcUrl = this.config.get<string>('blockchain.rpcUrl');
    // const privateKey = this.config.get<string>('blockchain.privateKey');
    // const factoryAddress = this.config.get<string>('blockchain.contracts.tokenFactory');

    // Placeholder for blockchain deployment
    const contractAddress = `0x${'0'.repeat(40)}`; // Placeholder
    const deployTxHash = `0x${'0'.repeat(64)}`; // Placeholder

    return this.prisma.token.create({
      data: {
        projectId,
        contractAddress,
        name: data.name,
        symbol: data.symbol,
        maxSupply: data.maxSupply,
        priceUsd: data.priceUsd,
        deployedAt: new Date(),
        deployTxHash,
        factoryAddress: this.config.get<string>('blockchain.contracts.tokenFactory') || '',
      },
    });
  }

  async updatePrice(projectId: string, newPrice: number) {
    return this.prisma.token.update({
      where: { projectId },
      data: { priceUsd: newPrice },
    });
  }
}
