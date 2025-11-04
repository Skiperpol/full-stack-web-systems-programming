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
import { CreateDiscountDto } from './dtos/create-discount.dto';
import { UpdateDiscountDto } from './dtos/update-discount.dto';
import { DiscountResponseDto } from './dtos/discount-response.dto';
import { IDiscountService } from '../../domain/ports/i-discounts.service';
import { IProductService } from '../../../products/domain/ports/i-products.service';
import { ProductResponseDto } from '../../../products/adapters/api/dtos/product-response.dto';

@ApiTags('discounts')
@Controller('discounts')
export class DiscountController {
  constructor(
    private readonly discountService: IDiscountService,
    private readonly productService: IProductService,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Create a new discount' })
  @ApiResponse({
    status: 201,
    description: 'Discount created successfully',
    type: DiscountResponseDto,
  })
  @ApiResponse({ status: 400, description: 'Bad request' })
  async create(
    @Body() createDiscountDto: CreateDiscountDto,
  ): Promise<DiscountResponseDto> {
    const discountData = {
      ...createDiscountDto,
      validFrom: new Date(createDiscountDto.validFrom),
      validTo: new Date(createDiscountDto.validTo),
    };

    const discountModel = await this.discountService.create(discountData);
    const responseDto = new DiscountResponseDto();
    Object.assign(responseDto, discountModel);
    return responseDto;
  }

  @Get()
  @ApiOperation({ summary: 'Get all discounts with their products' })
  @ApiResponse({
    status: 200,
    description: 'List of all discounts with products',
    type: [DiscountResponseDto],
  })
  async findAll(): Promise<any[]> {
    const discounts = await this.discountService.findAllWithRelations();
    return discounts.map((discount) => ({
      id: discount.id,
      name: discount.name,
      percentage: discount.percentage,
      description: discount.description,
      validFrom: discount.validFrom,
      validTo: discount.validTo,
      products: (discount.products || []).map((product: any) => {
        const dto = new ProductResponseDto();
        Object.assign(dto, product);
        return dto;
      }),
    }));
  }

  @Get(':id/products')
  @ApiOperation({ summary: 'Get all products with a discount' })
  @ApiParam({ name: 'id', description: 'Discount ID' })
  @ApiResponse({
    status: 200,
    description: 'List of products with the discount',
    type: [ProductResponseDto],
  })
  @ApiResponse({ status: 404, description: 'Discount not found' })
  async getProducts(@Param('id') id: string): Promise<ProductResponseDto[]> {
    await this.discountService.findOne(id);
    const products = await this.productService.findByDiscountId(id);
    return products.map((product) => {
      const dto = new ProductResponseDto();
      Object.assign(dto, product);
      return dto;
    });
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a discount by ID with products' })
  @ApiParam({ name: 'id', description: 'Discount ID' })
  @ApiResponse({
    status: 200,
    description: 'Discount found with products',
    type: DiscountResponseDto,
  })
  @ApiResponse({ status: 404, description: 'Discount not found' })
  async findOne(@Param('id') id: string): Promise<any> {
    const discount = await this.discountService.findOneWithRelations(id);
    return {
      id: discount.id,
      name: discount.name,
      percentage: discount.percentage,
      description: discount.description,
      validFrom: discount.validFrom,
      validTo: discount.validTo,
      products: (discount.products || []).map((product: any) => {
        const dto = new ProductResponseDto();
        Object.assign(dto, product);
        return dto;
      }),
    };
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update a discount' })
  @ApiParam({ name: 'id', description: 'Discount ID' })
  @ApiBody({ type: UpdateDiscountDto })
  @ApiResponse({
    status: 200,
    description: 'Discount updated successfully',
    type: DiscountResponseDto,
  })
  @ApiResponse({ status: 400, description: 'Bad request' })
  @ApiResponse({ status: 404, description: 'Discount not found' })
  async update(
    @Param('id') id: string,
    @Body() updateDiscountDto: UpdateDiscountDto,
  ): Promise<DiscountResponseDto> {
    const updateData = {
      ...updateDiscountDto,
      validFrom: updateDiscountDto.validFrom
        ? new Date(updateDiscountDto.validFrom)
        : undefined,
      validTo: updateDiscountDto.validTo
        ? new Date(updateDiscountDto.validTo)
        : undefined,
    };

    const updatedModel = await this.discountService.update(id, updateData);

    const responseDto = new DiscountResponseDto();
    Object.assign(responseDto, updatedModel);
    return responseDto;
  }

  @Put(':id/percentage')
  @ApiOperation({ summary: 'Update discount percentage' })
  @ApiParam({ name: 'id', description: 'Discount ID' })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        percentage: { type: 'number', description: 'New percentage (0-100)' },
      },
      required: ['percentage'],
    },
  })
  @ApiResponse({
    status: 200,
    description: 'Percentage updated successfully',
    type: DiscountResponseDto,
  })
  @ApiResponse({ status: 400, description: 'Bad request' })
  @ApiResponse({ status: 404, description: 'Discount not found' })
  async updatePercentage(
    @Param('id') id: string,
    @Body('percentage') newPercentage: number,
  ): Promise<DiscountResponseDto> {
    const updatedModel = await this.discountService.updatePercentage(
      id,
      newPercentage,
    );

    const responseDto = new DiscountResponseDto();
    Object.assign(responseDto, updatedModel);
    return responseDto;
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete a discount' })
  @ApiParam({ name: 'id', description: 'Discount ID' })
  @ApiResponse({ status: 204, description: 'Discount deleted successfully' })
  @ApiResponse({ status: 404, description: 'Discount not found' })
  async delete(@Param('id') id: string): Promise<void> {
    await this.discountService.delete(id);
  }
}
