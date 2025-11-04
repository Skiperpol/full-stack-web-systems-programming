import { ApiProperty } from '@nestjs/swagger';
import { ClientResponseDto } from '../../../../clients/adapters/api/dtos/client-response.dto';
import { WarehouseResponseDto } from '../../../../warehouses/adapters/api/dtos/warehouse-response.dto';
import { DiscountResponseDto } from '../../../../discounts/adapters/api/dtos/discount-response.dto';

export class ProductWithRelationsResponseDto {
  @ApiProperty({
    description: 'Unique product identifier',
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  id: string;

  @ApiProperty({
    description: 'Product name',
    example: 'Laptop Dell XPS 13',
  })
  name: string;

  @ApiProperty({
    description: 'Product price in USD',
    example: 1299.99,
  })
  price: number;

  @ApiProperty({
    description: 'Product description',
    example: 'High-performance laptop with 13-inch display',
  })
  description: string;

  @ApiProperty({
    description: 'Warehouse where the product is stored',
    type: () => WarehouseResponseDto,
  })
  warehouse: WarehouseResponseDto;

  @ApiProperty({
    description: 'Client who owns the product',
    type: () => ClientResponseDto,
  })
  client: ClientResponseDto;

  @ApiProperty({
    description: 'Discount applied to this product',
    type: () => DiscountResponseDto,
    nullable: true,
  })
  discount: DiscountResponseDto | null;
}
