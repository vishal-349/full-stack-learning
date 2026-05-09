let users = new Map();

users.set(1, "Vishal");
users.set(2, "Rahul");

console.log(users.get(1)); // Vishal

for (let [id, name] of users) {
  console.log(id, name);
}