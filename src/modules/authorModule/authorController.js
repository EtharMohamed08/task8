import { Router } from "express";
import { createAuthor } from "./authorService.js";

const router = Router();

router.post("/collection/authors", async (req, res) => {
  const { name, nationality } = req.body;

  const result = await createAuthor(name, nationality);

  return res.json({
    message: "Author inserted successfully",
    result,
  });
});

export default router;