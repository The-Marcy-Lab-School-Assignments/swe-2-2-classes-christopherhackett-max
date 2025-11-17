class Rectangle {
  constructor(length, width) {
    this.length = length;
    this.width = width;
  }
  getArea() {
    return this.length * this.width
  }
  getPerimeter() {
    return (this.length + this.width) * 2
  }
  isSquare() {
    return this.length === this.width ? true : false
  }
}

class Vehicle {
  passengers = []
  constructor(type, capacity, color) {
    this.type = type;
    this.capacity = capacity
    !color ? this.color = `black` : this.color = color;
  }
  paint(color) {
    return this.color = color
  }
  addPassenger(passenger) {
    return this.passengers.length === this.capacity ? -1 : this.passengers.push(passenger) && this.passengers.length
  }

}

class PasswordManager {
  #privPassword = ''
  constructor(password) {
    this.#privPassword = password;
  }
  checkPassword(attempt) {
    return attempt === this.#privPassword ? true : false
  }
  setPassword(oldPassword, newPassword) {
    if (oldPassword === this.#privPassword) {
      this.#privPassword = newPassword
      return true
    } else {
      return false
    }
  }

}

class TodoList {
  #items = []
  constructor(title) {
    this.title = title
  }
  addItem(description) {
    this.#items.push(description)
    return this.#items.length
  }
  removeItem(description) {
    return this.#items.includes(description) ? this.#items.splice(this.#items.indexOf(description), 1) && description : null
  }
  getItems() {
    return [...this.#items]
  }
}

class BankAccount {
  #balance;
  static #totalBalance = 0;
  constructor(firstName, lastName, balance) {
    this.firstName = firstName
    this.lastName = lastName
    if (balance) {
      this.#balance = balance
    } else {
      this.#balance = 0;
    }
    BankAccount.#totalBalance += this.#balance;
  }
  deposit(amount) {
    this.#balance += amount
    BankAccount.#totalBalance += amount
    return `Your balance is $${this.#balance.toFixed(2)}`
  }
  withdraw(amount) {
    if (amount > this.#balance) {
      return `You do not have enough funds.`
    }
    this.#balance -= amount
    BankAccount.#totalBalance -= amount
    return `Your balance is $${this.#balance.toFixed(2)}.`
  }
  showBalance() {
    return `Your balance is $${this.#balance.toFixed(2)}`
  }
  static getTotalHoldings() {
    return BankAccount.#totalBalance
  }
}

module.exports = {
  Rectangle,
  Vehicle,
  PasswordManager,
  TodoList,
  BankAccount,
};
