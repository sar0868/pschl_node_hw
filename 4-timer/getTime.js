const TimePeriod = { h: 0, m: 0, s: 0 };

function getTime(data) {
  data.forEach((item) => {
    let arg = splitInput(item);
    if (arg) {
      if (arg[1] in TimePeriod) {
        TimePeriod[arg[1]] = arg[0];
      }
    }
  });
  const hours = TimePeriod["h"];
  const minutes = TimePeriod["m"];
  const seconds = TimePeriod["s"];
  return [hours, minutes, seconds];
}

function splitInput(input) {
  const numMatch = input.match(/\d+/);
  if (numMatch && numMatch["index"] == 0) {
    const number = parseInt([numMatch[0]]);
    const timePeriod = input.split(numMatch[0])[1];
    return [number, timePeriod];
  }
}

module.exports = { getTime };
