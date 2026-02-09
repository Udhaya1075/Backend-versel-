const  express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express(); // Create an Express application for app to handle http requests

app.use(cors()); 
app.use(express.json()); // Middleware to parse JSON request bodies

// Db connection 
mongoose.connect("mongodb://localhost:27017/sampledb")
.then (() => console.log("Connected to MongoDB")) //Like if else statement to check if the connection is successful or not
.catch((err) => console.log(err));


const StudentSchema = new mongoose.Schema({
    name: String,
    course: String
});

const Student=mongoose.model("Student", StudentSchema); //Training the database with the schema

app.post("/add",async (req, res) => {
    const student = new Student(req.body);
    await student.save(); // Save the student data to the database
    res.send("Student added successfully");
});

app.get("/students", async (req, res) => {
    const data = await Student.find(); // Retrieve all student records from the database
    res.json(data); // Send the student data as a JSON response
});

// Delete a student info from the database
app.delete("/delete/:id", async (req, res) => {
    await Student.findByIdAndDelete(req.params.id); // Find the student by ID and delete it from the database
    res.send("Student deleted successfully");
});

//Server start 
app.listen(5000, () => {
    console.log("Backend is running on port 5000");
});



//Run using command npx nodemon server.jsx in the terminal to start the server and connect to the database.

