function timer(hours, minutes, seconds) {
  const time = ((hours * 60 + minutes) * 60 + seconds) * 1000;
  let msg = "";
  if (hours) {
    msg += `${hours} час. `;
  }
  if (minutes) {
    msg += `${minutes} мин. `;
  }
  if (seconds) {
    msg += `${seconds} сек.`;
  }
  if (!msg) {
    msg = "0 сек.";
  }
  setTimeout(() => {
    console.log(`Прошло ${msg}`);
  }, time);
}

module.exports = { timer };
