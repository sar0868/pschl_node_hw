const { timer } = require("./timer.js");
const { getTime } = require("./getTime.js");

const args = process.argv;

if (args.length < 3 || args.length > 5) {
  console.log("Incorrect input");
  return;
}
const data = args.slice(2);
timer(...getTime(data));
