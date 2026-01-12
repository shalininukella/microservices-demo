import app from "./app.js";

const PORT = 3002;

app.listen(PORT, () => {
    console.log(`Product Service running on port ${PORT}`);
});