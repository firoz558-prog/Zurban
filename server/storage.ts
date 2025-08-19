import { type Product, type InsertProduct } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<any | undefined>;
  getUserByUsername(username: string): Promise<any | undefined>;
  createUser(user: any): Promise<any>;
  getAllProducts(): Promise<Product[]>;
  getProductsByCategory(category: string): Promise<Product[]>;
  getProduct(id: string): Promise<Product | undefined>;
  createProduct(product: InsertProduct): Promise<Product>;
}

export class MemStorage implements IStorage {
  private users: Map<string, any>;
  private products: Map<string, Product>;

  constructor() {
    this.users = new Map();
    this.products = new Map();
    this.initializeProducts();
  }

  private initializeProducts() {
    const sampleProducts: Product[] = [
      {
        id: "1",
        name: "Rainbow Stripe Tee",
        category: "boys",
        ageRange: "Ages 4-8",
        price: "19.99",
        originalPrice: null,
        imageUrl: "https://images.unsplash.com/photo-1519689373023-dd07c7988603?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
        isNew: 1,
        isSale: 0,
        isBestseller: 0,
      },
      {
        id: "2",
        name: "Sparkle Tutu Dress",
        category: "girls",
        ageRange: "Ages 3-7",
        price: "34.99",
        originalPrice: null,
        imageUrl: "https://images.unsplash.com/photo-1522771930-78848d9293e8?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
        isNew: 0,
        isSale: 0,
        isBestseller: 0,
      },
      {
        id: "3",
        name: "Dino Adventure Hoodie",
        category: "boys",
        ageRange: "Ages 5-10",
        price: "24.99",
        originalPrice: "32.99",
        imageUrl: "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
        isNew: 0,
        isSale: 1,
        isBestseller: 0,
      },
      {
        id: "4",
        name: "Summer Bloom Dress",
        category: "girls",
        ageRange: "Ages 4-9",
        price: "28.99",
        originalPrice: null,
        imageUrl: "https://pixabay.com/get/g638bdbfddcdfa487ed484f4db2c285ef9aa2c8b3383d493c21c3a9796db85990309911af5fd380fb4858517797c52a68422f6d1ad1fc6136719177690afac9ed_1280.jpg",
        isNew: 0,
        isSale: 0,
        isBestseller: 0,
      },
      {
        id: "5",
        name: "Animal Friends Romper",
        category: "babies",
        ageRange: "6-18 months",
        price: "16.99",
        originalPrice: null,
        imageUrl: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
        isNew: 0,
        isSale: 0,
        isBestseller: 1,
      },
      {
        id: "6",
        name: "Super Hero Tee",
        category: "boys",
        ageRange: "Ages 3-8",
        price: "22.99",
        originalPrice: null,
        imageUrl: "https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
        isNew: 0,
        isSale: 0,
        isBestseller: 0,
      },
      {
        id: "7",
        name: "Magical Unicorn Sweater",
        category: "girls",
        ageRange: "Ages 4-9",
        price: "31.99",
        originalPrice: null,
        imageUrl: "https://pixabay.com/get/gd3b0232f54d8af8b1fcc7da245c76d3ece9b9ee32e8afc85b28bb75b5e7da366abecad000211c272ce0c499b724617406984a7bd3cdeb4cf39aead4b6c7e1356_1280.jpg",
        isNew: 1,
        isSale: 0,
        isBestseller: 0,
      },
      {
        id: "8",
        name: "Rainbow Patch Overalls",
        category: "toddlers",
        ageRange: "Ages 2-4",
        price: "26.99",
        originalPrice: null,
        imageUrl: "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
        isNew: 0,
        isSale: 0,
        isBestseller: 0,
      },
    ];

    sampleProducts.forEach(product => {
      this.products.set(product.id, product);
    });
  }

  async getUser(id: string): Promise<any | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<any | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: any): Promise<any> {
    const id = randomUUID();
    const user = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getAllProducts(): Promise<Product[]> {
    return Array.from(this.products.values());
  }

  async getProductsByCategory(category: string): Promise<Product[]> {
    if (category === "all") {
      return this.getAllProducts();
    }
    return Array.from(this.products.values()).filter(
      (product) => product.category === category
    );
  }

  async getProduct(id: string): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const id = randomUUID();
    const product: Product = { 
      ...insertProduct, 
      id,
      isNew: insertProduct.isNew || 0,
      isSale: insertProduct.isSale || 0,
      isBestseller: insertProduct.isBestseller || 0,
    };
    this.products.set(id, product);
    return product;
  }
}

export const storage = new MemStorage();
