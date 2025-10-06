const { add } = require("./add.js");
const { multiply } = require("./multiply.js");

args = process.argv;
if (args.length != 5) {
  console.log("Incorrect input");
  return;
}
const num1 = Number(args[2]);
const num2 = Number(args[3]);
const operation = args[4];

switch (operation) {
  case "add":
    console.log(add(num1, num2));
    break;
  case "multiply":
    console.log(multiply(num1, num2));
    break;
  default:
    console.log("Incorrect operation");
}
