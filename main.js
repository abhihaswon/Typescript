import express from "express";
const app = express();
app.get("/", (req, res) => {
    res.send("Hello world");
});
app.listen(4569, () => {
    console.log("SERVER IS RUNNING");
});
//# sourceMappingURL=main.js.map