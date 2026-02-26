import { IsString, IsNumber, IsIn, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateInvestmentDto {
  @ApiProperty({ example: 'clxxxxxxxxxxxxxxxxx' })
  @IsString()
  projectId!: string;

  @ApiProperty({ example: 1000, description: 'Monto en USD' })
  @IsNumber()
  @Min(1)
  amount!: number;

  @ApiProperty({
    example: 'BANK_TRANSFER',
    enum: ['BANK_TRANSFER', 'CREDIT_CARD', 'MERCADOPAGO', 'STABLECOIN', 'CRYPTO_WALLET'],
  })
  @IsString()
  @IsIn(['BANK_TRANSFER', 'CREDIT_CARD', 'MERCADOPAGO', 'STABLECOIN', 'CRYPTO_WALLET'])
  paymentMethod!: string;
}
