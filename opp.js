function Phone(brand, model) {
  this.brand = brand;
  this.model = model;
  this.details = () => {
    console.log(this.brand, this.model);
  };
}

export function Rectangle(width, height) {
  this.width = width;
  this.height = height;
  this.area = () => {
    console.log(this.width * this.height);
  };
}

export function BankAccount(owner, balance) {
  this.owner = owner;
  this.balance = balance;
  this.checkBalance = () => {
    console.log(`your balance ${this.balance}`);
  };
  this.deposit = (deposit) => {
    this.balance += deposit;
  };
  this.withdraw = (withdraw) => {
    this.balance -= withdraw;
  };
}

export function Animal(name) {
  this.speak = () => {
    console.log(`${name} makes a sound`);
  };
}

export function Dog(name) {
  this.bark = () => {
    console.log(`${name} makes a sound`);
  };
}
const cat = new Animal(`cat`);
const rocky = new Dog(`rocky`);
Object.setPrototypeOf(rocky, cat);

rocky.speak();

export function Vehicle(type) {
  this.type = type;
  this.describe = () => {
    console.log(`this is a ${type}`);
  };
}

export function Car(brand) {
  this.brand = brand;
  this.info = () => {
    console.log(`this is a ${this.brand} ${this.type}`);
  };
}

const Vehicle1 = new Vehicle(`car`);
const brand = new Car(`toyota`);
Object.setPrototypeOf(brand, Vehicle1);

Vehicle1.describe();
brand.info();

class Book {
  constructor(title, author) {
    this.title = title;
    this.author = author;
  }
  info() {
    console.log(`${this.title} by ${this.author}`);
  }
}

class Person {
  constructor(name) {
    this.name = name;
  }
  greet() {
    console.log(`Hello, I'm ${this.name}`);
  }
}

class Student extends Person {
  constructor(name, school) {
    super();
    this.name = name;
    this.school = school;
  }
  study() {
    console.log(`${this.name} is
studying at ${this.school}`);
  }
}

class Employee {
  #salary;
  getSalary() {
    console.log(this.#salary);
  }
  work() {
    console.log(`Employee is working`);
  }
}

class Manager extends Employee {
  constructor() {
    super(salary);
  }
  work() {
    console.log(`Manager is managing`);
  }
}
