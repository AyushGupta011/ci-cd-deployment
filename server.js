import express from "express";
import "dotenv/config";


const app=express();
const PORT=process.env.PORT || 3000;
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.get("/", (req, res) => {
  res.send("Hello, World!");
}
);

import routes from "./routes/index.js";
app.use(routes);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
}
);
