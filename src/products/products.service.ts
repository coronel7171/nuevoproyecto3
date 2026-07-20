import { Injectable } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Injectable()
export class ProductsService {
  private products = [
    {
      id: 1,
      name: 'Product 1',
      price: 10.99,
      stock: 100,
    },
  ];

  getProducts() {
    return this.products;
  }

  getProductById(id: number) {
    const product = this.products.find((product) => product.id === id);
    if (!product) {
      return `Product with id ${id} not found`;
    }

    return product;
  }

  createProduct(product: CreateProductDto) {
    const newProduct = {
      id: this.products.length + 1,
      ...product,
    };
    this.products.push(newProduct);
    return newProduct;
  }

  findAll() {
    return `This action returns all products`;
  }

  findOne(id: number) {
    return `This action returns a #${id} product`;
  }

  updateProduct(id: number, data: UpdateProductDto) {
    const product = this.products.find((product) => product.id === id);
    if (!product) {
      return `Product with id ${id} not found`;
    }
    Object.assign(product, data);
    return product;
  }

  deleteProduct(id: number) {
    this.products = this.products.filter((product) => product.id !== id);
    return `Product with id ${id} removed`;
  }
}
