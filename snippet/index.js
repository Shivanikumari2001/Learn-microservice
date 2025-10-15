import express from "express";
import snippetRoutes from "./routes/snippet.js"; // same variable name used below
import cors from "cors"
const app = express();
const PORT = 8000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors({
    origin:"http://localhost:5173"
}))
// Routes
app.use("/api/v1/snippet", snippetRoutes);

// Server Start
app.listen(PORT, () => {
  console.log(`Server listening at port ${PORT}`);
});
