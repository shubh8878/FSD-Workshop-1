const EventEmitter = require("node:events");

// Custom events
const custom = new EventEmitter();

custom.on("greet", (name) => {
  console.log(`Hello, ${name}!`);
});

custom.on("exit", (code) => {
  console.log(`Exit event received with code ${code}.`);
});

custom.emit("greet", "Student");
custom.emit("exit", 0);

// Simulate a button click
const button = new EventEmitter();

button.on("click", () => {
  console.log("Listener 1: button clicked");
});

button.on("click", () => {
  console.log("Listener 2: update interface");
});

button.emit("click");

// Event loop
console.log("1. Synchronous start");

process.nextTick(() => {
  console.log("2. process.nextTick callback");
});

setTimeout(() => {
  console.log("3. setTimeout callback");
}, 0);

setImmediate(() => {
  console.log("4. setImmediate callback");
});

console.log("5. Synchronous end");
