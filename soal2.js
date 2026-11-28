class DeliveryOrder {
  constructor(id) {
    this.id = id;
    this.type = "delivery";
    this.status = "created";
  }
}

class PickupOrder {
  constructor(id) {
    this.id = id;
    this.type = "pickup";
    this.status = "created";
  }
}

class OrderFactory {
  createOrder(type, id) {
    const normalizedType = String(type).toLowerCase();
    if (normalizedType === "delivery") {
      return new DeliveryOrder(id);
    }
    if (normalizedType === "pickup") {
      return new PickupOrder(id);
    }
    throw new Error("Unknown order type!");
  }
}

class OrderTracker {
  constructor() {
    this.observers = [];
  }

  subscribe(observer) {
    if (!this.observers.includes(observer)) {
      this.observers.push(observer);
    }
  }

  unsubscribe(observer) {
    this.observers = this.observers.filter((obs) => obs !== observer);
  }

  updateStatus(order, status) {
    order.status = status;
    this.observers.forEach((observer) => observer.update(order));
  }
}

class CustomerApp {
  update(order) {
    console.log(`[Customer] Order ${order.id} (${order.type}) is ${order.status}`);
  }
}

class KitchenDisplay {
  update(order) {
    if (order.status === "preparing") {
      console.log(`[Kitchen] Cook order ${order.id}`);
    }
  }
}

class AdminDashboard {
  constructor() {
    this.logs = [];
  }

  update(order) {
    console.log(`[Admin] ${order.id} -> ${order.status}`);
    this.logs.push({ id: order.id, status: order.status });
  }

  report() {
    console.log(`Total update tercatat: ${this.logs.length}`);
  }
}

// ===== Skenario pengujian =====
const factory = new OrderFactory();
const tracker = new OrderTracker();

const customer = new CustomerApp();
const kitchen = new KitchenDisplay();
const admin = new AdminDashboard();

tracker.subscribe(customer);
tracker.subscribe(kitchen);
tracker.subscribe(admin);

const d = factory.createOrder("delivery", "D-101");
const p = factory.createOrder("pickup", "P-201");

tracker.updateStatus(d, "preparing");
tracker.updateStatus(p, "preparing");

tracker.unsubscribe(kitchen);

tracker.updateStatus(d, "on the way");
tracker.updateStatus(p, "ready for pickup");

admin.report();

try {
  factory.createOrder("drone", "X-1");
} catch (err) {
  console.log("Error:", err.message);
}