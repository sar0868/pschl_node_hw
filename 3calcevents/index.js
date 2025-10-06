const { add } = require("./add.js");
const { multiply } = require("./multiply.js");
const EventEmitter = require("events");

const emitter = new EventEmitter();

const addNumbers = (num1, num2) => {
  console.log(add(num1, num2));
};

const multiplyNumbers = (num1, num2) => {
  console.log(multiply(num1, num2));
};

emitter.once("add", addNumbers);
emitter.once("multiply", multiplyNumbers);

const args = process.argv;
if (args.length != 5) {
  console.log("Incorrect input");
  return;
}
const num1 = Number(args[2]);
const num2 = Number(args[3]);
const operation = args[4];

switch (operation) {
  case "add":
    emitter.emit("add", num1, num2);
    break;
  case "multiply":
    emitter.emit("multiply", num1, num2);
    break;
  default:
    console.log("Incorrect operation");
}
