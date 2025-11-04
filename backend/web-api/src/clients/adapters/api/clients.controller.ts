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
import { CreateClientDto } from './dtos/create-client.dto';
import { UpdateClientDto } from './dtos/update-client.dto';
import { ClientResponseDto } from './dtos/client-response.dto';
import { IClientService } from '../../domain/ports/i-clients.service';
import { IProductService } from '../../../products/domain/ports/i-products.service';
import { ProductResponseDto } from '../../../products/adapters/api/dtos/product-response.dto';

@ApiTags('clients')
@Controller('clients')
export class ClientController {
  constructor(
    private readonly clientService: IClientService,
    private readonly productService: IProductService,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Create a new client' })
  @ApiResponse({
    status: 201,
    description: 'Client created successfully',
    type: ClientResponseDto,
  })
  @ApiResponse({ status: 400, description: 'Bad request' })
  async create(
    @Body() createClientDto: CreateClientDto,
  ): Promise<ClientResponseDto> {
    const clientModel = await this.clientService.create(createClientDto);
    const responseDto = new ClientResponseDto();
    Object.assign(responseDto, clientModel);
    return responseDto;
  }

  @Get()
  @ApiOperation({ summary: 'Get all clients with their products' })
  @ApiResponse({
    status: 200,
    description: 'List of all clients with products',
    type: [ClientResponseDto],
  })
  async findAll(): Promise<any[]> {
    const clients = await this.clientService.findAllWithRelations();
    return clients.map((client) => ({
      id: client.id,
      firstName: client.firstName,
      lastName: client.lastName,
      email: client.email,
      phone: client.phone,
      products: (client.products || []).map((product: any) => {
        const dto = new ProductResponseDto();
        Object.assign(dto, product);
        return dto;
      }),
    }));
  }

  @Get(':id/products')
  @ApiOperation({ summary: 'Get all products for a client' })
  @ApiParam({ name: 'id', description: 'Client ID' })
  @ApiResponse({
    status: 200,
    description: 'List of products for the client',
    type: [ProductResponseDto],
  })
  @ApiResponse({ status: 404, description: 'Client not found' })
  async getProducts(@Param('id') id: string): Promise<ProductResponseDto[]> {
    await this.clientService.findOne(id);
    const products = await this.productService.findByClientId(id);
    return products.map((product) => {
      const dto = new ProductResponseDto();
      Object.assign(dto, product);
      return dto;
    });
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a client by ID with products' })
  @ApiParam({ name: 'id', description: 'Client ID' })
  @ApiResponse({
    status: 200,
    description: 'Client found with products',
    type: ClientResponseDto,
  })
  @ApiResponse({ status: 404, description: 'Client not found' })
  async findOne(@Param('id') id: string): Promise<any> {
    const client = await this.clientService.findOneWithRelations(id);
    const responseDto: any = {
      id: client.id,
      firstName: client.firstName,
      lastName: client.lastName,
      email: client.email,
      phone: client.phone,
      products: (client.products || []).map((product: any) => {
        const dto = new ProductResponseDto();
        Object.assign(dto, product);
        return dto;
      }),
    };
    return responseDto;
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update a client' })
  @ApiParam({ name: 'id', description: 'Client ID' })
  @ApiBody({ type: UpdateClientDto })
  @ApiResponse({
    status: 200,
    description: 'Client updated successfully',
    type: ClientResponseDto,
  })
  @ApiResponse({ status: 400, description: 'Bad request' })
  @ApiResponse({ status: 404, description: 'Client not found' })
  async update(
    @Param('id') id: string,
    @Body() updateClientDto: UpdateClientDto,
  ): Promise<ClientResponseDto> {
    const updatedModel = await this.clientService.update(id, updateClientDto);

    const responseDto = new ClientResponseDto();
    Object.assign(responseDto, updatedModel);
    return responseDto;
  }

  @Put(':id/email')
  @ApiOperation({ summary: 'Update client email' })
  @ApiParam({ name: 'id', description: 'Client ID' })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        email: {
          type: 'string',
          format: 'email',
          description: 'New email address',
        },
      },
      required: ['email'],
    },
  })
  @ApiResponse({
    status: 200,
    description: 'Email updated successfully',
    type: ClientResponseDto,
  })
  @ApiResponse({ status: 400, description: 'Bad request' })
  @ApiResponse({ status: 404, description: 'Client not found' })
  async updateEmail(
    @Param('id') id: string,
    @Body('email') newEmail: string,
  ): Promise<ClientResponseDto> {
    const updatedModel = await this.clientService.updateEmail(id, newEmail);

    const responseDto = new ClientResponseDto();
    Object.assign(responseDto, updatedModel);
    return responseDto;
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete a client' })
  @ApiParam({ name: 'id', description: 'Client ID' })
  @ApiResponse({ status: 204, description: 'Client deleted successfully' })
  @ApiResponse({ status: 404, description: 'Client not found' })
  async delete(@Param('id') id: string): Promise<void> {
    await this.clientService.delete(id);
  }
}
