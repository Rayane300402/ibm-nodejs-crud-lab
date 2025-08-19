const e = require("express");
const express = require("express");
const router = express.Router();

let users = [
  {
    firstName: "John",
    lastName: "wick",
    email: "johnwick@gamil.com",
    DOB: "22-01-1990",
  },
  {
    firstName: "John",
    lastName: "smith",
    email: "johnsmith@gamil.com",
    DOB: "21-07-1983",
  },
  {
    firstName: "Joyal",
    lastName: "white",
    email: "joyalwhite@gamil.com",
    DOB: "21-03-1989",
  },
];

// GET request: Retrieve all users
// curl localhost:5000/user
router.get("/", (req, res) => {
  res.send(users); 
});

// GET by specific ID request: Retrieve a single user with email ID
router.get("/:email", (req, res) => {
  const email = req.params.email;
  let filtereduser = users.filter((user) => user.email === email);
  res.send(filtereduser); 
});

// POST request: Create a new user
// curl --request POST 'localhost:5000/user?firstName=Jon&lastName=Lovato&email=jonlovato@theworld.com&DOB=10/10/1995'
router.post("/", (req, res) => {
  console.log(req);
  users.push({
    firstName: req.query.firstName,
    lastName: req.query.lastName,
    email: req.query.email,
    DOB: req.query.DOB,
  });
  res.send("The user " + req.query.firstName + " has been added!");
});

// PUT request: Update the details of a user by email ID
//  curl --request PUT 'localhost:5000/user/johnsmith@gamil.com?DOB=1/1/1971'
router.put("/:email", (req, res) => {
  const email = req.params.email;
console.log(email)
  let filteredusers = users.filter((user) => user.email === email);

  if (filteredusers.length > 0) {
    let filtered_user = filteredusers[0];

    let DOB = req.query.DOB;
    let firstName = req.query.firstName;
    let lastName = req.query.lastName;
    let emailAdd = req.query.email;

    if (DOB) {
      filtered_user.DOB = DOB;
    }

    if (firstName) {
      filtered_user.firstName = firstName;
    }

    if (lastName) {
      filtered_user.lastName = lastName;
    }

    if (emailAdd) {
      filtered_user.email = email;
    }

    users = users.filter((user) => user.email !== email);
    users.push(filtered_user);
    res.send(`User with the email ${email} updated.`);
  } else {

     res.send(`No User with the email ${email} exists.`);
  }
});

// DELETE request: Delete a user by email ID
// curl --request DELETE 'localhost:5000/user/johnsmith@gamil.com'
router.delete("/:email", (req, res) => {
  const email = req.params.email;

  let filteredusers = users.filter((user) => user.email !== email);
  users = filteredusers;
  res.send(`User with the email ${email} deleted.`); //This line is to be replaced with actual return value
});

module.exports = router;
