const express = require("express");
const cors = require("cors");
const orders = require("./orders.json");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;

app.get("/health", (req, res) => {
    res.json({
        status: "UP"
    });
});

app.get("/orders", (req, res) => {

    const auth = req.headers.authorization;
    const clientId = req.headers["x-client-id"];

    if (
        auth !== "Bearer dummy-jwt-token" ||
        clientId !== "reporting-service"
    ) {
        return res.status(401).json({
            message: "Unauthorized"
        });
    }

    const fromDate = req.query.fromDate;
    const toDate = req.query.toDate;

    console.log("fromDate:", fromDate);
    console.log("toDate:", toDate);

    res.json(orders);
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});