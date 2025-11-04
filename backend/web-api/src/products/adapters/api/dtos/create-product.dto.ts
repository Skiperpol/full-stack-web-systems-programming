import {
  IsString,
  IsNumber,
  IsPositive,
  IsUUID,
  IsOptional,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateProductDto {
  @ApiProperty({
    description: 'Product name',
    example: 'Laptop Dell XPS 13',
  })
  @IsString()
  readonly name: string;

  @ApiProperty({
    description: 'Product price in USD',
    example: 1299.99,
    minimum: 0.01,
  })
  @IsNumber()
  @IsPositive()
  readonly price: number;

  @ApiProperty({
    description: 'Product description',
    example: 'High-performance laptop with 13-inch display',
  })
  @IsString()
  readonly description: string;

  @ApiProperty({ description: 'Warehouse ID where the product is stored' })
  @IsUUID()
  readonly warehouseId: string;

  @ApiProperty({ description: 'Client ID who owns the product' })
  @IsUUID()
  readonly clientId: string;

  @ApiProperty({
    description: 'Discount ID applied to this product',
    required: false,
  })
  @IsOptional()
  @IsUUID()
  readonly discountId?: string;
}
