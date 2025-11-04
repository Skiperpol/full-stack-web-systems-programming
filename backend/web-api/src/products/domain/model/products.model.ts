export class ProductModel {
  public id: string;
  public name: string;
  public price: number;
  public description: string;
  public warehouseId: string;
  public clientId: string;
  public discountId: string | null;

  constructor(
    id: string,
    name: string,
    price: number,
    description: string,
    warehouseId: string,
    clientId: string,
    discountId: string | null = null,
  ) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.description = description;
    this.warehouseId = warehouseId;
    this.clientId = clientId;
    this.discountId = discountId;
  }

  public updateName(newName: string): void {
    if (!newName || newName.trim().length === 0) {
      throw new Error('Product name cannot be empty.');
    }
    this.name = newName.trim();
  }

  public updatePrice(newPrice: number): void {
    if (newPrice <= 0) {
      throw new Error('Price must be positive.');
    }
    this.price = newPrice;
  }

  public updateDescription(newDescription: string): void {
    if (!newDescription || newDescription.trim().length === 0) {
      throw new Error('Product description cannot be empty.');
    }
    this.description = newDescription.trim();
  }

  public updateWarehouse(warehouseId: string): void {
    this.warehouseId = warehouseId;
  }

  public updateClient(clientId: string): void {
    this.clientId = clientId;
  }

  public setDiscount(discountId: string | null): void {
    this.discountId = discountId;
  }
}
