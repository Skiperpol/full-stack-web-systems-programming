import {
  Controller,
  Post,
  Body,
  Get,
  Param,
  Put,
  Delete,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiBody,
} from '@nestjs/swagger';
import { CreateWarehouseDto } from './dtos/create-warehouse.dto';
import { UpdateWarehouseDto } from './dtos/update-warehouse.dto';
import { WarehouseResponseDto } from './dtos/warehouse-response.dto';
import { IWarehouseService } from '../../domain/ports/i-warehouses.service';
import { IProductService } from '../../../products/domain/ports/i-products.service';
import { ProductResponseDto } from '../../../products/adapters/api/dtos/product-response.dto';

@ApiTags('warehouses')
@Controller('warehouses')
export class WarehouseController {
  constructor(
    private readonly warehouseService: IWarehouseService,
    private readonly productService: IProductService,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Create a new warehouse' })
  @ApiResponse({
    status: 201,
    description: 'Warehouse created successfully',
    type: WarehouseResponseDto,
  })
  @ApiResponse({ status: 400, description: 'Bad request' })
  async create(
    @Body() createWarehouseDto: CreateWarehouseDto,
  ): Promise<WarehouseResponseDto> {
    const warehouseModel =
      await this.warehouseService.create(createWarehouseDto);
    const responseDto = new WarehouseResponseDto();
    Object.assign(responseDto, warehouseModel);
    return responseDto;
  }

  @Get()
  @ApiOperation({ summary: 'Get all warehouses with their products' })
  @ApiResponse({
    status: 200,
    description: 'List of all warehouses with products',
    type: [WarehouseResponseDto],
  })
  async findAll(): Promise<any[]> {
    const warehouses = await this.warehouseService.findAllWithRelations();
    return warehouses.map((warehouse) => ({
      id: warehouse.id,
      name: warehouse.name,
      address: warehouse.address,
      capacity: warehouse.capacity,
      products: (warehouse.products || []).map((product: any) => {
        const dto = new ProductResponseDto();
        Object.assign(dto, product);
        return dto;
      }),
    }));
  }

  @Get(':id/products')
  @ApiOperation({ summary: 'Get all products in a warehouse' })
  @ApiParam({ name: 'id', description: 'Warehouse ID' })
  @ApiResponse({
    status: 200,
    description: 'List of products in the warehouse',
    type: [ProductResponseDto],
  })
  @ApiResponse({ status: 404, description: 'Warehouse not found' })
  async getProducts(@Param('id') id: string): Promise<ProductResponseDto[]> {
    await this.warehouseService.findOne(id);
    const products = await this.productService.findByWarehouseId(id);
    return products.map((product) => {
      const dto = new ProductResponseDto();
      Object.assign(dto, product);
      return dto;
    });
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a warehouse by ID with products' })
  @ApiParam({ name: 'id', description: 'Warehouse ID' })
  @ApiResponse({
    status: 200,
    description: 'Warehouse found with products',
    type: WarehouseResponseDto,
  })
  @ApiResponse({ status: 404, description: 'Warehouse not found' })
  async findOne(@Param('id') id: string): Promise<any> {
    const warehouse = await this.warehouseService.findOneWithRelations(id);
    return {
      id: warehouse.id,
      name: warehouse.name,
      address: warehouse.address,
      capacity: warehouse.capacity,
      products: (warehouse.products || []).map((product: any) => {
        const dto = new ProductResponseDto();
        Object.assign(dto, product);
        return dto;
      }),
    };
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update a warehouse' })
  @ApiParam({ name: 'id', description: 'Warehouse ID' })
  @ApiBody({ type: UpdateWarehouseDto })
  @ApiResponse({
    status: 200,
    description: 'Warehouse updated successfully',
    type: WarehouseResponseDto,
  })
  @ApiResponse({ status: 400, description: 'Bad request' })
  @ApiResponse({ status: 404, description: 'Warehouse not found' })
  async update(
    @Param('id') id: string,
    @Body() updateWarehouseDto: UpdateWarehouseDto,
  ): Promise<WarehouseResponseDto> {
    const updatedModel = await this.warehouseService.update(
      id,
      updateWarehouseDto,
    );

    const responseDto = new WarehouseResponseDto();
    Object.assign(responseDto, updatedModel);
    return responseDto;
  }

  @Put(':id/capacity')
  @ApiOperation({ summary: 'Update warehouse capacity' })
  @ApiParam({ name: 'id', description: 'Warehouse ID' })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        capacity: { type: 'number', description: 'New capacity' },
      },
      required: ['capacity'],
    },
  })
  @ApiResponse({
    status: 200,
    description: 'Capacity updated successfully',
    type: WarehouseResponseDto,
  })
  @ApiResponse({ status: 400, description: 'Bad request' })
  @ApiResponse({ status: 404, description: 'Warehouse not found' })
  async updateCapacity(
    @Param('id') id: string,
    @Body('capacity') newCapacity: number,
  ): Promise<WarehouseResponseDto> {
    const updatedModel = await this.warehouseService.updateCapacity(
      id,
      newCapacity,
    );

    const responseDto = new WarehouseResponseDto();
    Object.assign(responseDto, updatedModel);
    return responseDto;
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete a warehouse' })
  @ApiParam({ name: 'id', description: 'Warehouse ID' })
  @ApiResponse({ status: 204, description: 'Warehouse deleted successfully' })
  @ApiResponse({ status: 404, description: 'Warehouse not found' })
  async delete(@Param('id') id: string): Promise<void> {
    await this.warehouseService.delete(id);
  }
}
