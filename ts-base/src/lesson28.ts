// 1
class Worker {
  public name: string;

  constructor(name:string) {
    this.name = name;
  }
  work() {
    return `${this.name} працює.`;
  }
}

class Developer extends Worker {
  programmingLanguage: string;
  
  constructor(name: string, programmingLanguage: string) {
    super(name);
    this.programmingLanguage = programmingLanguage;
  }
  work() {
    const base = super.work();
    return `${base} ${this.name} пише код на ${this.programmingLanguage}.`;
  }
}
// перевірка
const developer = new Developer("Олена", "TypeScript");
console.log(developer.work()); // Виведе: "Олена працює. Олена пише код на TypeScript."
// 2

class Rectangle {
  width: number;
  height: number;

  constructor(width: number, height: number) {
    this.width = width;
    this.height = height;
  }
  getArea() {
    return this.width * this.height;
  }
}

class Square extends Rectangle {
  constructor(public side: number) {
    super(side, side);
  }
  describe(): string {
    return `Квадрат зі стороною ${this.side} має площу ${super.getArea()}`;
  }
}

// перевірка
const square = new Square(5);
console.log(square.describe()); // Виведе: "Квадрат зі стороною 5 має площу 25"

// 3
class BankAccount {
  protected balance: number;

  constructor(initialBalance: number) {
    this.balance = initialBalance;
  }

  deposit(amount: number): void {
    this.balance += amount;
  }
}

class SavingsAccount extends BankAccount {
  addInterest(rate: number): void {
    this.balance += this.balance * (rate / 100);
  }
  getBalance(): number {
    return this.balance;
  }
}
// перевірка
const savingsAccount = new SavingsAccount(1000);
savingsAccount.deposit(500);
savingsAccount.addInterest(5);
console.log(savingsAccount.getBalance()); // Виведе: 1575