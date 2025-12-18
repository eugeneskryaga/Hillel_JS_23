// TASK #1
console.log("TASK #1");

const employee = {
  name: "Vitalii",
  position: "Developer",
  level: "Middle",
  salary: 2500,
};
const { name, salary } = employee;
const destrEmployee = { fullname: name, monthlySalary: salary };

console.log(destrEmployee);

// TASK #2
console.log("TASK #2");

const settings = {
  mode: "light",
  notifications: true,
  volume: 70,
};

const updatedSettings = { ...settings, mode: "dark" };
console.log(updatedSettings);

// TASK #3
console.log("TASK #3");

const car = {
  brand: "Mazda",
  model: "CX-5",
  year: 2018,
  mileage: 90000,
  color: "red",
};

const { brand, ...details } = car;
console.log(brand);
console.log(details);

// TASK #4
console.log("TASK #4");

const departments = [
  { title: "HR", budget: 15000 },
  { title: "IT", budget: 45000 },
  { title: "Marketing", budget: 20000 },
];

let totalBudget = 0;
departments.forEach(department => {
  totalBudget += department.budget;
});

console.log(totalBudget);

// TASK #5
console.log("TASK #5");

const items = [
  { name: "Book", price: 200 },
  { name: "Pen", price: 30 },
  { name: "Notebook", price: 80 },
];

const newItems = items.map(item => {
  const newPrice = item.price + item.price * 0.15;
  return { ...item, price: newPrice };
});

console.log(newItems);

// TASK #6
console.log("TASK #6");

const accounts = [
  { user: "Anna", active: true },
  { user: "Oleg", active: false },
  { user: "Nina", active: true },
];

const filteredAccs = accounts.filter(({ active }) => active === true);
console.log(filteredAccs);

// TASK #7
console.log("TASK #7");

const users = [
  { name: "Stepan", email: "s@example.com" },
  { name: "Olha", email: "o@example.com" },
  { name: "Ihor", email: "i@example.com" },
];

const user = users.find(user => user.email === "o@example.com");
console.log(user);

// TASK #8
console.log("TASK #8");

const words = ["dog", "window", "car", "elephant"];
const index = words.findIndex(word => word.length > 5);

console.log(index);

// TASK #9
console.log("TASK #9");

const students = [
  { name: "Ivan", subjects: ["math", "physics"] },
  { name: "Olya", subjects: ["biology"] },
  { name: "Nazar", subjects: ["chemistry", "math"] },
];

const subjects = students.flatMap(student => student.subjects);
console.log(subjects);

// TASK #10
console.log("TASK #10");

const products = [
  { title: "Camera", price: 500 },
  { title: "Tripod", price: 120 },
  { title: "Light", price: 250 },
  { title: "Mic", price: 80 },
];

const filteredProducts = products
  .filter(item => item.price > 200)
  .map(item => `${item.title} - ${item.price}`);
console.log(filteredProducts);
