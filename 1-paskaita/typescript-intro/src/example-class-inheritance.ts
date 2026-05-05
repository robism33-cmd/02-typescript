class MenuItem {
  title: string;
  price: number;
  isAvailable: boolean;

  constructor(title: string, price: number, isAvailable: boolean) {
    this.title = title;
    this.price = price;
    this.isAvailable = isAvailable;
  }
  changeAvailability() {
    this.isAvailable = !this.isAvailable;
  }
}

class Burger extends MenuItem {
  constructor(title: string, price: number, isAvailable: boolean) {
    super(title, price, isAvailable);
  }
  recipePrice(): number {
    return this.price * 0.5;
  }
}
class Pizza extends MenuItem {
  constructor(title: string, price: number, isAvailable: boolean) {
    super(title, price, isAvailable);
  }
}
const randomProduct = new MenuItem("Random Product", 9.99, true);

console.log("Random Product:", randomProduct);

const cheeseburger = new Burger("big mac", 5.99, true);
console.log("Cheeseburger:", cheeseburger);
console.log("Recipe Price:", cheeseburger.recipePrice());
cheeseburger.changeAvailability();
console.log("Availability:", cheeseburger.isAvailable);
const pizza = new Pizza("Margherita", 12.99, true);
console.log("Pizza:", pizza);
