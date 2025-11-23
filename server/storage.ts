import { type Product, type InsertProduct, type Location, type InsertLocation, type Booking, type InsertBooking } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Products
  getProducts(): Promise<Product[]>;
  getProduct(id: string): Promise<Product | undefined>;
  createProduct(product: InsertProduct): Promise<Product>;
  
  // Locations
  getLocations(): Promise<Location[]>;
  getLocation(id: string): Promise<Location | undefined>;
  createLocation(location: InsertLocation): Promise<Location>;
  
  // Bookings
  getBookings(): Promise<Booking[]>;
  getBooking(id: string): Promise<Booking | undefined>;
  createBooking(booking: InsertBooking): Promise<Booking>;
}

export class MemStorage implements IStorage {
  private products: Map<string, Product>;
  private locations: Map<string, Location>;
  private bookings: Map<string, Booking>;

  constructor() {
    this.products = new Map();
    this.locations = new Map();
    this.bookings = new Map();
    this.seedInitialData();
  }

  private seedInitialData() {
    // Seed products based on the menu images
    const productsData: InsertProduct[] = [
      {
        name: "Classic Cheese Cake",
        flavor: "Classic",
        description: "Our signature cheesecake with a rich, creamy texture on a buttery graham cracker crust. Timeless and delicious.",
        price: 100,
        image: null,
      },
      {
        name: "Blueberry Cheese Cake",
        flavor: "Blueberry",
        description: "Smooth cheesecake topped with fresh blueberry compote. A perfect balance of sweet and tangy.",
        price: 149,
        image: null,
      },
      {
        name: "Mango Cheese Cake",
        flavor: "Mango",
        description: "Tropical mango-flavored cheesecake that brings sunshine to every bite. Made with real mango puree.",
        price: 120,
        image: null,
      },
      {
        name: "Kiwi Cheese Cake",
        flavor: "Kiwi",
        description: "Refreshing kiwi cheesecake with a vibrant green color and tangy-sweet flavor profile.",
        price: 159,
        image: null,
      },
      {
        name: "Ki-ki Oreo Cheese Cake",
        flavor: "Ki-ki Oreo",
        description: "Cookies and cream lovers' dream! Loaded with crushed Oreos throughout the creamy cheesecake.",
        price: 139,
        image: null,
      },
    ];

    productsData.forEach(product => {
      const id = randomUUID();
      this.products.set(id, { ...product, id });
    });

    // Seed locations
    const locationsData: InsertLocation[] = [
      {
        name: "Anantapur Main Branch",
        address: "Main Street, Anantapur, Near City Center",
        hours: "Open every Sunday, 9:00 AM - 8:00 PM",
      },
      {
        name: "Anantapur East Branch",
        address: "East Avenue, Anantapur, Opposite Park",
        hours: "Saturday & Sunday, 10:00 AM - 7:00 PM",
      },
      {
        name: "Anantapur Mall Location",
        address: "Anantapur Shopping Mall, Ground Floor",
        hours: "Friday to Sunday, 11:00 AM - 9:00 PM",
      },
    ];

    locationsData.forEach(location => {
      const id = randomUUID();
      this.locations.set(id, { ...location, id });
    });
  }

  // Products
  async getProducts(): Promise<Product[]> {
    return Array.from(this.products.values());
  }

  async getProduct(id: string): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const id = randomUUID();
    const product: Product = { ...insertProduct, id };
    this.products.set(id, product);
    return product;
  }

  // Locations
  async getLocations(): Promise<Location[]> {
    return Array.from(this.locations.values());
  }

  async getLocation(id: string): Promise<Location | undefined> {
    return this.locations.get(id);
  }

  async createLocation(insertLocation: InsertLocation): Promise<Location> {
    const id = randomUUID();
    const location: Location = { ...insertLocation, id };
    this.locations.set(id, location);
    return location;
  }

  // Bookings
  async getBookings(): Promise<Booking[]> {
    return Array.from(this.bookings.values());
  }

  async getBooking(id: string): Promise<Booking | undefined> {
    return this.bookings.get(id);
  }

  async createBooking(insertBooking: InsertBooking): Promise<Booking> {
    const id = randomUUID();
    const booking: Booking = {
      ...insertBooking,
      id,
      createdAt: new Date(),
    };
    this.bookings.set(id, booking);
    return booking;
  }
}

export const storage = new MemStorage();
