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
  NotFoundException,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiBody,
} from '@nestjs/swagger';
import { CreateProductDto } from './dtos/create-product.dto';
import { UpdateProductDto } from './dtos/update-product.dto';
import { ProductResponseDto } from './dtos/product-response.dto';
import { ProductWithRelationsResponseDto } from './dtos/product-with-relations-response.dto';
import { IProductService } from '../../domain/ports/i-products.service';
import { WarehouseResponseDto } from 'src/warehouses/adapters/api/dtos/warehouse-response.dto';
import { DiscountResponseDto } from 'src/discounts/adapters/api/dtos/discount-response.dto';
import { ClientResponseDto } from 'src/clients/adapters/api/dtos/client-response.dto';

@ApiTags('products')
@Controller('products')
export class ProductController {
  constructor(private readonly productService: IProductService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new product' })
  @ApiResponse({
    status: 201,
    description: 'Product created successfully',
    type: ProductResponseDto,
  })
  @ApiResponse({ status: 400, description: 'Bad request' })
  async create(
    @Body() createProductDto: CreateProductDto,
  ): Promise<ProductResponseDto> {
    const productModel = await this.productService.create(createProductDto);
    const responseDto = new ProductResponseDto();
    Object.assign(responseDto, productModel);
    return responseDto;
  }

  @Get('with-relations')
  @ApiOperation({
    summary: 'Get all products with relations (client, warehouse, discount)',
  })
  @ApiResponse({
    status: 200,
    description: 'List of all products with relations',
    type: [ProductWithRelationsResponseDto],
  })
  async findAllWithRelations(): Promise<ProductWithRelationsResponseDto[]> {
    const models = await this.productService.findAllWithRelations();
    return models.map((model) => {
      const dto = new ProductWithRelationsResponseDto();
      dto.id = model.id;
      dto.name = model.name;
      dto.price = model.price;
      dto.description = model.description;
      dto.warehouse = (model.warehouse as WarehouseResponseDto) ?? null;
      dto.client = (model.client as ClientResponseDto) ?? null;
      dto.discount = (model.discount as DiscountResponseDto) ?? null;
      return dto;
    });
  }

  @Get('with-relations/:id')
  @ApiOperation({
    summary: 'Get a product by ID with relations (client, warehouse, discount)',
  })
  @ApiParam({ name: 'id', description: 'Product ID' })
  @ApiResponse({
    status: 200,
    description: 'Product found with relations',
    type: ProductWithRelationsResponseDto,
  })
  @ApiResponse({ status: 404, description: 'Product not found' })
  async findOneWithRelations(
    @Param('id') id: string,
  ): Promise<ProductWithRelationsResponseDto> {
    const model = await this.productService.findOneWithRelations(id);
    const dto = new ProductWithRelationsResponseDto();
    dto.id = model.id;
    dto.name = model.name;
    dto.price = model.price;
    dto.description = model.description;
    dto.warehouse = (model.warehouse as WarehouseResponseDto) ?? null;
    dto.client = (model.client as ClientResponseDto) ?? null;
    dto.discount = (model.discount as DiscountResponseDto) ?? null;
    return dto;
  }

  @Get()
  @ApiOperation({ summary: 'Get all products' })
  @ApiResponse({
    status: 200,
    description: 'List of all products',
    type: [ProductResponseDto],
  })
  async findAll(): Promise<ProductResponseDto[]> {
    const models = await this.productService.findAll();
    return models.map((model) => {
      const dto = new ProductResponseDto();
      Object.assign(dto, model);
      return dto;
    });
  }

  @Get(':id/client')
  @ApiOperation({ summary: 'Get the client for a product' })
  @ApiParam({ name: 'id', description: 'Product ID' })
  @ApiResponse({
    status: 200,
    description: 'Client found for the product',
    type: ClientResponseDto,
  })
  @ApiResponse({ status: 404, description: 'Product or client not found' })
  async getClient(@Param('id') id: string): Promise<ClientResponseDto> {
    const product = await this.productService.findOneWithRelations(id);
    if (!product.client) {
      throw new NotFoundException('Client not found for this product');
    }
    const dto = new ClientResponseDto();
    Object.assign(dto, product.client);
    return dto;
  }

  @Get(':id/warehouse')
  @ApiOperation({ summary: 'Get the warehouse for a product' })
  @ApiParam({ name: 'id', description: 'Product ID' })
  @ApiResponse({
    status: 200,
    description: 'Warehouse found for the product',
    type: WarehouseResponseDto,
  })
  @ApiResponse({ status: 404, description: 'Product or warehouse not found' })
  async getWarehouse(@Param('id') id: string): Promise<WarehouseResponseDto> {
    const product = await this.productService.findOneWithRelations(id);
    if (!product.warehouse) {
      throw new NotFoundException('Warehouse not found for this product');
    }
    const dto = new WarehouseResponseDto();
    Object.assign(dto, product.warehouse);
    return dto;
  }

  @Get(':id/discount')
  @ApiOperation({ summary: 'Get the discount for a product' })
  @ApiParam({ name: 'id', description: 'Product ID' })
  @ApiResponse({
    status: 200,
    description: 'Discount found for the product (or null if no discount)',
    type: DiscountResponseDto,
  })
  @ApiResponse({
    status: 404,
    description: 'Product not found',
  })
  async getDiscount(
    @Param('id') id: string,
  ): Promise<DiscountResponseDto | null> {
    const product = await this.productService.findOneWithRelations(id);
    if (!product.discount) {
      return null;
    }
    const dto = new DiscountResponseDto();
    Object.assign(dto, product.discount);
    return dto;
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a product by ID' })
  @ApiParam({ name: 'id', description: 'Product ID' })
  @ApiResponse({
    status: 200,
    description: 'Product found',
    type: ProductResponseDto,
  })
  @ApiResponse({ status: 404, description: 'Product not found' })
  async findOne(@Param('id') id: string): Promise<ProductResponseDto> {
    const productModel = await this.productService.findOne(id);

    const responseDto = new ProductResponseDto();
    Object.assign(responseDto, productModel);
    return responseDto;
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update a product' })
  @ApiParam({ name: 'id', description: 'Product ID' })
  @ApiBody({ type: UpdateProductDto })
  @ApiResponse({
    status: 200,
    description: 'Product updated successfully',
    type: ProductResponseDto,
  })
  @ApiResponse({ status: 400, description: 'Bad request' })
  @ApiResponse({ status: 404, description: 'Product not found' })
  async update(
    @Param('id') id: string,
    @Body() updateProductDto: UpdateProductDto,
  ): Promise<ProductResponseDto> {
    const updatedModel = await this.productService.update(id, updateProductDto);

    const responseDto = new ProductResponseDto();
    Object.assign(responseDto, updatedModel);
    return responseDto;
  }

  @Put(':id/price')
  @ApiOperation({ summary: 'Update product price' })
  @ApiParam({ name: 'id', description: 'Product ID' })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        price: { type: 'number', description: 'New price' },
      },
      required: ['price'],
    },
  })
  @ApiResponse({
    status: 200,
    description: 'Price updated successfully',
    type: ProductResponseDto,
  })
  @ApiResponse({ status: 400, description: 'Bad request' })
  @ApiResponse({ status: 404, description: 'Product not found' })
  async updatePrice(
    @Param('id') id: string,
    @Body('price') newPrice: number,
  ): Promise<ProductResponseDto> {
    const updatedModel = await this.productService.updatePrice(id, newPrice);

    const responseDto = new ProductResponseDto();
    Object.assign(responseDto, updatedModel);
    return responseDto;
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete a product' })
  @ApiParam({ name: 'id', description: 'Product ID' })
  @ApiResponse({ status: 204, description: 'Product deleted successfully' })
  @ApiResponse({ status: 404, description: 'Product not found' })
  async delete(@Param('id') id: string): Promise<void> {
    await this.productService.delete(id);
  }
}
