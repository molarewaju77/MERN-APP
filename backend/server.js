require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const workoutRoutes = require("./routes/workouts");

// express app
const app = express();

// MIDDLEWARE    
app.use(express.json());

app.use((req, res, next) => {
  console.log(req.path, req.method);
  next();
});

//routes
app.use("/api/workouts", workoutRoutes);

//connect to db|
mongoose
  .connect(process.env.MONG_URI)
  .then(() => {
    //listen for requests from the client only after the connection to the database is successful. This ensures that the application does not try to handle requests before it is ready to do so.
    app.listen(process.env.PORT, () => {
      console.log("connected to db a& listentning on port", process.env.PORT);
    });
  })
  .catch((error) => {
    //this can occur when the URI is incorrrect or the database is not reachable. It is important to handle this error properly to avoid application crashes.
    console.log(error);
  });

// //routes
// app.get("/", (req, res) => {
//   res.json({ mssg: "Welcome to the appp michaael" });
// });

// //TESTING ROUTES

// // app.get("/godsowngadgets", (req, res) => {
// //   res.json({
// //     msg: "we sell all kind of gadgets iphones , samsungs , laptops and many more",
// //   });
// // });
