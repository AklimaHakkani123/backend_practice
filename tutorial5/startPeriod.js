// function classStarted(Emitter) {
//   setTimeout(() => {
//     Emitter.emit("status", {
//       name: "hima",
//       age: 24,
//     });
//   }, 2000);
// }
// module.exports = classStarted;
const EventEmitter = require("events");

class School extends EventEmitter {
  classPeriod() {
    setTimeout(() => {
      this.emit("status", {
        name: "hima",
        age: 25,
      });
    }, 2000);
  }
}
module.exports = School;
