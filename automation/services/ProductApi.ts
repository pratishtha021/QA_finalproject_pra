import { APIRequestContext } from '@playwright/test';

export class ProductApi {
  constructor(private request: APIRequestContext) {}

  async getAll() {
    const response = await this.request.get('/api/productsList');
    return response.json();
  }

  async search(word: string) {
    const response = await this.request.post('/api/searchProduct', { form: { search_product: word } });
    return response.json();
  }

  async searchWithoutWord() {
    const response = await this.request.post('/api/searchProduct');
    return response.json();
  }

  async postToProductList() {
    const response = await this.request.post('/api/productsList');
    return response.json();
  }
}