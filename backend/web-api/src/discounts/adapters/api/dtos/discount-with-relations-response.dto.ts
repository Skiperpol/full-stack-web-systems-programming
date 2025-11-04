import { ApiProperty } from '@nestjs/swagger';
import { ProductResponseDto } from '../../../../products/adapters/api/dtos/product-response.dto';

export class DiscountWithRelationsResponseDto {
  @ApiProperty({
    description: 'Unique discount identifier',
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  id: string;

  @ApiProperty({
    description: 'Discount name',
    example: 'Summer Sale',
  })
  name: string;

  @ApiProperty({
    description: 'Discount percentage (0-100)',
    example: 15,
  })
  percentage: number;

  @ApiProperty({
    description: 'Discount description',
    example: 'Summer sale discount for all products',
  })
  description: string;

  @ApiProperty({
    description: 'Discount valid from date',
    example: '2024-06-01T00:00:00Z',
  })
  validFrom: Date;

  @ApiProperty({
    description: 'Discount valid to date',
    example: '2024-08-31T23:59:59Z',
  })
  validTo: Date;

  @ApiProperty({
    description: 'Products with this discount applied',
    type: () => [ProductResponseDto],
  })
  products: ProductResponseDto[];
}
