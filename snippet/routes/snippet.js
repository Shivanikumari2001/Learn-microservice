import express from "express";
import { createSnippet, getAllSnippets } from "../controller/snippet.js";

const router = express.Router();

// Create snippet
router.post("/", createSnippet);

// Get all snippets
router.get("/", getAllSnippets);

export default router;
