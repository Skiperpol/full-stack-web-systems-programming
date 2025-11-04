# Web Systems Programming API

## Project Description

A WebAPI application implementing the Hexagonal Architecture (Ports & Adapters), providing CRUD operations (Create, Read, Update, Delete) and utilizing DTOs (Data Transfer Objects) for data validation and transfer.

## Hexagonal Architecture

The application is built following Hexagonal Architecture principles, which provides:

- **Layer separation**: Domain, Application, Infrastructure
- **Framework independence**: Core business logic is separated from implementation details
- **Testability**: Each layer can be tested independently
- **Flexibility**: Easy to swap adapters without affecting business logic

### Module Structure

Each module (Products, Warehouses, Discounts, Clients) consists of:

```
src/
├── domain/
│   ├── model/           # Domain models (business logic)
│   ├── ports/           # Interfaces (ports)
│   └── types/           # Domain types and interfaces
├── application/         # Application services
└── adapters/
    ├── api/             # Controllers and DTOs
    │   └── dtos/        # Data Transfer Objects
    └── persistence/     # TypeORM repositories and entities
```

## CRUD Operations

The application implements standard CRUD operations for each module:

### Products
- `POST /api/products` - Create a new product
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `GET /api/products/with-relations` - Get all products with relations (warehouse, client, discount)
- `GET /api/products/with-relations/:id` - Get product by ID with relations
- `GET /api/products/:id/client` - Get client for a product
- `GET /api/products/:id/warehouse` - Get warehouse for a product
- `GET /api/products/:id/discount` - Get discount for a product
- `PUT /api/products/:id` - Update a product
- `PUT /api/products/:id/price` - Update product price
- `DELETE /api/products/:id` - Delete product

### Warehouses
- `POST /api/warehouses` - Create a new warehouse
- `GET /api/warehouses` - Get all warehouses with products
- `GET /api/warehouses/:id` - Get warehouse by ID with products
- `GET /api/warehouses/:id/products` - Get all products in a warehouse
- `PUT /api/warehouses/:id` - Update a warehouse
- `PUT /api/warehouses/:id/capacity` - Update warehouse capacity
- `DELETE /api/warehouses/:id` - Delete warehouse

### Discounts
- `POST /api/discounts` - Create a new discount
- `GET /api/discounts` - Get all discounts with products
- `GET /api/discounts/:id` - Get discount by ID with products
- `GET /api/discounts/:id/products` - Get all products with a discount
- `PUT /api/discounts/:id` - Update a discount
- `PUT /api/discounts/:id/percentage` - Update discount percentage
- `DELETE /api/discounts/:id` - Delete discount

### Clients
- `POST /api/clients` - Create a new client
- `GET /api/clients` - Get all clients with products
- `GET /api/clients/:id` - Get client by ID with products
- `GET /api/clients/:id/products` - Get all products for a client
- `PUT /api/clients/:id` - Update a client
- `PUT /api/clients/:id/email` - Update client email
- `DELETE /api/clients/:id` - Delete client

## DTOs (Data Transfer Objects)

DTOs provide input data validation and response structure control:

### CreateProductDto Example
```typescript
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
}
```

## Technologies

- **NestJS 11** - Node.js framework
- **TypeORM 0.3** - ORM for PostgreSQL
- **PostgreSQL** - Database
- **TypeScript 5.7** - Programming language
- **class-validator** - DTO validation
- **class-transformer** - Data transformation
- **Swagger/OpenAPI** - API documentation (Swagger UI Express)
- **Jest** - Testing framework
- **RxJS** - Reactive programming library

## Installation and Running

### Requirements
- Node.js (v18+)
- PostgreSQL (v12+)
- npm or yarn

### Database Configuration

1. Install PostgreSQL
2. Create a database:
```bash
createdb web_systems_db
```

### Environment Configuration

1. Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

2. Edit `.env` file:
```env
# Database Configuration
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
POSTGRES_USER=postgres
POSTGRES_PASSWORD=your_password
POSTGRES_DB=web_systems_db

# Application Configuration
NODE_ENV=development
PORT=3000
```

### Install Dependencies

```bash
npm install
```

### Run Application

```bash
# Development mode
npm run start:dev

# Production mode
npm run start:prod
```

The application will be available at: `http://localhost:3000`

## Swagger Documentation

API documentation is automatically generated and available at:
**http://localhost:3000/api/docs**

### Swagger UI Features:
- Interactive documentation of all endpoints
- Ability to test API directly from the browser
- Detailed parameter and response descriptions
- Input and output data examples
- Categorized by tags for each module

### Usage Example:
1. Open http://localhost:3000/api/docs
2. Expand the "products" section
3. Click on endpoint "POST /api/products"
4. Click "Try it out"
5. Enter data in JSON format
6. Click "Execute" to test the endpoint

## Testing

### Test Structure

The project contains unit tests for:
- **Domain models** - Business logic tests
- **Application services** - Tests with repository mocks

### Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:cov

# Run e2e tests
npm run test:e2e
```

### Unit Test Example

```typescript
describe('ProductModel', () => {
  let productModel: ProductModel;

  beforeEach(() => {
    productModel = new ProductModel(
      'test-id',
      'Test Product',
      99.99,
      'Test Description'
    );
  });

  it('should create a product with valid data', () => {
    expect(productModel.id).toBe('test-id');
    expect(productModel.name).toBe('Test Product');
    expect(productModel.price).toBe(99.99);
  });

  it('should update price with valid value', () => {
    productModel.updatePrice(149.99);
    expect(productModel.price).toBe(149.99);
  });
});
```

## Environment Configuration (.env)

### Environment Variables

| Variable | Description | Default Value |
|----------|-------------|---------------|
| `POSTGRES_HOST` | Database host | `localhost` |
| `POSTGRES_PORT` | Database port | `5432` |
| `POSTGRES_USER` | Database username | `postgres` |
| `POSTGRES_PASSWORD` | Database password | - |
| `POSTGRES_DB` | Database name | `web_systems_db` |
| `NODE_ENV` | Application environment | `development` |
| `PORT` | Application port | `3000` |

## Seeder

The application includes a seeder module for populating the database with sample data.

### Seeder Usage

```bash
# Seed sample data
npm run seeder:seed

# Clear database
npm run seeder:clear

# Display database statistics
npm run seeder:stats
```

## NPM Scripts

| Script | Description |
|--------|-------------|
| `npm run build` | Build the application |
| `npm run start` | Start the application |
| `npm run start:dev` | Start in development mode |
| `npm run start:prod` | Start in production mode |
| `npm test` | Run tests |
| `npm run test:watch` | Run tests in watch mode |
| `npm run test:cov` | Run tests with coverage |
| `npm run lint` | Check code with ESLint |
| `npm run format` | Format code with Prettier |
| `npm run seeder:seed` | Seed sample data to database |
| `npm run seeder:clear` | Clear the database |
| `npm run seeder:stats` | Display database statistics |

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
