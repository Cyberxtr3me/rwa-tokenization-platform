import { IsString, Matches } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class ConnectWalletDto {
  @ApiProperty({ example: '0x1234567890abcdef1234567890abcdef12345678' })
  @IsString()
  @Matches(/^0x[a-fA-F0-9]{40}$/, { message: 'Debe ser una direccion de wallet Ethereum valida' })
  walletAddress!: string;
}
