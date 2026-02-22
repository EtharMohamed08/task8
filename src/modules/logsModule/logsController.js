import { Router } from "express";
import { createLogsCappedCollection ,insertLog } from "./logsService.js";

const router = Router();

router.post("/collection/logs/capped", async (req, res) => {
  const result = await createLogsCappedCollection();

  return res.json(result);
});

router.post("/", async (req, res) => {
  const { bookId, action } = req.body;
  const result = await insertLog(bookId, action);
  res.json(result);
});

export default router;