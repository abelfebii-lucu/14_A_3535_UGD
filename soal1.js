class Coffee {
  constructor(name, size) {
    this.name = name;
    this.size = size;
    this.price = size === "small" ? 15000 : 22000;
  }

  describe() {
    return `Coffee ${this.name} (${this.size}) - Rp${this.price}`;
  }
}

class Tea {
  constructor(name, size) {
    this.name = name;
    this.size = size;
    this.price = size === "small" ? 12000 : 18000;
  }

  describe() {
    return `Tea ${this.name} (${this.size}) - Rp${this.price}`;
  }
}

class DrinkFactory {
  createDrink(type, name, size) {
    const normalizedSize = String(size).toLowerCase();
    if (normalizedSize !== "small" && normalizedSize !== "large") {
      throw new Error("Invalid size!");
    }

    const normalizedType = String(type).toLowerCase();
    if (normalizedType === "coffee") {
      return new Coffee(name, normalizedSize);
    }
    if (normalizedType === "tea") {
      return new Tea(name, normalizedSize);
    }

    throw new Error("Unknown drink type!");
  }
}

class OrderManager {
  constructor() {
    if (OrderManager.instance) {
      return OrderManager.instance;
    }
    this.orders = [];
    OrderManager.instance = this;
  }

  addOrder(drink) {
    this.orders.push(drink);
  }

  printReceipt() {
    this.orders.forEach((order) => {
      console.log(order.describe());
    });

    const totalPesanan = this.orders.length;
    const subtotal = this.orders.reduce((sum, order) => sum + order.price, 0);
    const diskon = totalPesanan >= 2 ? Math.floor(subtotal * 0.1) : 0;
    const totalBayar = subtotal - diskon;

    console.log(`Total pesanan: ${totalPesanan}`);
    console.log(`Subtotal: Rp${subtotal}`);
    console.log(`Diskon (10%): Rp${diskon}`);
    console.log(`Total bayar: Rp${totalBayar}`);
  }
}

// ===== Skenario pengujian =====
const factory = new DrinkFactory();
const m1 = new OrderManager();
const m2 = new OrderManager();
console.log("Singleton valid:", m1 === m2);

m1.addOrder(factory.createDrink("coffee", "Latte", "large"));
m2.addOrder(factory.createDrink("TEA", "Lemon", "small"));

try {
  factory.createDrink("juice", "Mango", "small");
} catch (err) {
  console.log("Error:", err.message);
}

try {
  factory.createDrink("tea", "Lemon", "medium");
} catch (err) {
  console.log("Error:", err.message);
}

m1.printReceipt();