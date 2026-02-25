require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db")

const app = express();

connectDB();
app.use(cors("*"));
app.use(express.json());

app.use(express.urlencoded({extended: true}))


app.use("/api/V1/users", require("./routes/user.Route"))
app.use("/api/V1/products", require("./routes/product.route"));

const PORT = process.env.PORT || 5000;


app.listen(PORT, () => {
    console.log(`Server is up on port: ${PORT}`);
})