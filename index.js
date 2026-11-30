// Hello world express server
const express = require("express");
const app = express();
const cors = require("cors");

app.use(cors());
app.use(express.json());
require("dotenv").config();
const colors = require("colors");
const port = process.env.PORT || 5000
require("./DB/conn");

app.get("/", (req, res) => {
  res.status(200).json({
    status: "backend is running",
  });
}); 

// User routes
const userRoutes = require("./routes/users/userAuthenticate");
app.use("/userAuth/api", userRoutes);

// recipes routes
const recipeRoutes = require("./routes/recepies/recipeRoutes");
app.use("/recipes/api", recipeRoutes);

// review routes
const reviewRoutes = require("./routes/reviews/reviewRoute");
app.use("/review/api", reviewRoutes);

app.listen(port, () => {
  console.log(`Server start at port number ${port}`.italic.bgYellow.bold);
});
