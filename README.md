# Car Simulator (JavaScript)
This project is a simple car simulator written in JavaScript.

Users can create a virtual car and perform actions such as:
- Viewing the car price
- Refueling the car
- Driving the car and updating its mileage, fuel level, and price

## Project Requirements

- Create a car simulator using JavaScript
- Use a factory function to create a car object
- The car object must include:
  - brand
  - model
  - mileage
  - price
  - fuel level (starts at 50%)

### Methods

- **getPrice**
  - Returns the current price of the car as a message

- **refuel(amount)**
  - Increases fuel level
  - Fuel level cannot exceed 100%
  - Returns fuel status message

- **drive(km)**
  - Increases mileage
  - Every 100 km:
    - Consumes 5% fuel
    - Decreases price by 50 TL
  - Returns updated mileage message
 
  - ## Usage

```js
const carSimulator = require("./index");

const myCar = carSimulator("Volvo", "XC40", 10000, 850000);

console.log(myCar.getPrice());
console.log(myCar.refuel(10));
console.log(myCar.drive(200));

