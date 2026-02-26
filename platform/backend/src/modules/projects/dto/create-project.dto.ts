import { IsString, IsEnum, IsNumber, IsOptional, MinLength, MaxLength, Min } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateProjectDto {
  @ApiProperty({ example: 'Torre Residencial Palermo' })
  @IsString()
  @MinLength(5)
  @MaxLength(200)
  name!: string;

  @ApiProperty({ example: 'Proyecto de desarrollo inmobiliario en Palermo, Buenos Aires' })
  @IsString()
  @MinLength(20)
  description!: string;

  @ApiPropertyOptional({ example: 'Inversion en torre residencial premium' })
  @IsOptional()
  @IsString()
  @MaxLength(300)
  shortDescription?: string;

  @ApiProperty({ enum: ['REAL_ESTATE', 'COMMERCIAL_RE', 'COMPANY_EQUITY', 'DEBT_INSTRUMENT', 'SPORTS_RIGHTS', 'INFRASTRUCTURE', 'AGRICULTURE', 'OTHER'] })
  @IsString()
  assetType!: string;

  @ApiProperty({ enum: ['SALE_PARTICIPATION', 'RENTAL_INCOME', 'FIXED_YIELD', 'PROFIT_SHARING', 'REVENUE_SHARING', 'HYBRID'] })
  @IsString()
  economicRightType!: string;

  @ApiProperty({ example: 'AR', description: 'ISO 3166-1 alpha-2 country code' })
  @IsString()
  @MinLength(2)
  @MaxLength(2)
  jurisdiction!: string;

  @ApiProperty({ example: 500000 })
  @IsNumber()
  @Min(1000)
  targetAmount!: number;

  @ApiProperty({ example: 100 })
  @IsNumber()
  @Min(1)
  minimumInvestment!: number;

  @ApiPropertyOptional({ example: 12.5 })
  @IsOptional()
  @IsNumber()
  expectedYield?: number;

  @ApiPropertyOptional({ example: 'MONTHLY' })
  @IsOptional()
  @IsString()
  distributionFreq?: string;

  @ApiPropertyOptional({ example: 36 })
  @IsOptional()
  @IsNumber()
  projectDuration?: number;

  @ApiPropertyOptional({ example: 'RES-PAL' })
  @IsOptional()
  @IsString()
  @MaxLength(10)
  tokenSymbol?: string;

  @ApiPropertyOptional({ example: 'Buenos Aires, Palermo' })
  @IsOptional()
  @IsString()
  assetLocation?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  assetDescription?: string;
}
