const express = require("express");
const fs = require("fs");

const app = express();
app.use(express.json());

const FILE_PATH = "./users.json";

function readUsers() {
  const data = fs.readFileSync(FILE_PATH);
  return JSON.parse(data);
}

function writeUsers(users) {
  fs.writeFileSync(FILE_PATH, JSON.stringify(users, null, 2));
}

app.post("/user", (req, res) => {
  const users = readUsers();
  const { name, age, email } = req.body;

  const emailExists = users.find(u => u.email === email);
  if (emailExists) {
    return res.json({ message: "Email already exists." });
  }

  const newUser = {
    id: users.length + 1,
    name,
    age,
    email
  };

  users.push(newUser);
  writeUsers(users);

  res.json({ message: "User added successfully." });
});

app.patch("/user/:id", (req, res) => {
  const users = readUsers();
  const id = parseInt(req.params.id);

  const user = users.find(u => u.id === id);
  if (!user) {
    return res.json({ message: "User ID not found." });
  }

  if (req.body.name) user.name = req.body.name;
  if (req.body.age) user.age = req.body.age;
  if (req.body.email) user.email = req.body.email;

  writeUsers(users);
  res.json({ message: "User updated successfully." });
});

app.delete("/user/:id", (req, res) => {
  const users = readUsers();
  const id = parseInt(req.params.id);

  const index = users.findIndex(u => u.id === id);
  if (index === -1) {
    return res.json({ message: "User ID not found." });
  }

  users.splice(index, 1);
  writeUsers(users);

  res.json({ message: "User deleted successfully." });
});

app.get("/user/getByName", (req, res) => {
  const users = readUsers();
  const { name } = req.query;

  const user = users.find(u => u.name === name);
  if (!user) {
    return res.json({ message: "User name not found." });
  }

  res.json(user);
});

app.get("/user", (req, res) => {
  const users = readUsers();
  res.json(users);
});

app.get("/user/filter", (req, res) => {
  const users = readUsers();
  const minAge = parseInt(req.query.minAge);

  const result = users.filter(u => u.age >= minAge);

  if (result.length === 0) {
    return res.json({ message: "No user found." });
  }

  res.json(result);
});

app.get("/user/:id", (req, res) => {
  const users = readUsers();
  const id = parseInt(req.params.id);

  const user = users.find(u => u.id === id);

  if (!user) {
    return res.json({ message: "User not found." });
  }

  res.json(user);
});


app.listen(3000, () => {
  console.log("Server running on port 3000");
});
