import { Router } from "express";
import * as bookService from "./bookService.js";

const router = Router();

router.get("/collection/books", async (req, res) => {
  const data = await bookService.createBookCollection();
return res.json({
    message: "Book collection done",
   
  });});

router.post("/", async (req, res) => {
  const { title } = req.body;
  const data = await bookService.createBook(title);

  return res.json({
    message: "Book inserted",
    data,
  });
});

router.post("/books/index", async (req, res) => {
  const result = await bookService.createTitleIndex();
  res.json(result);
});



router.post("/", async (req, res) => {
  const result = await bookService.insertOneBook(req.body);
  res.json(result);
});

router.post("/batch", async (req, res) => {
  const result = await bookService.insertManyBooks(req.body);
  res.json(result);
});

router.patch("/:title", async (req, res) => {
  const result = await bookService.updateFutureYear(req.params.title);
  res.json(result);
});

router.get("/title", async (req, res) => {
  const result = await bookService.findByTitle(req.query.title);
  res.json(result);
});

router.get("/year", async (req, res) => {
  const { from, to } = req.query;
  const result = await bookService.findByYearRange(from, to);
  res.json(result);
});

router.get("/genres", async (req, res) => {
  const result = await bookService.findByGenre(req.query.genres);
  res.json(result);
});

router.get("/skip-limit", async (req, res) => {
  const result = await bookService.skipLimitBooks();
  res.json(result);
});

router.get("/year-integer", async (req, res) => {
  const result = await bookService.yearInteger();
  res.json(result);
});

router.get("/exclude-genres", async (req, res) => {
  const result = await bookService.excludeGenres();
  res.json(result);
});

router.delete("/before-year", async (req, res) => {
  const result = await bookService.deleteBeforeYear(req.query.year);
  res.json(result);
});

router.get("/aggregate1", async (req, res) => {
  const result = await bookService.aggregate1();
  res.json(result);
});

router.get("/aggregate2", async (req, res) => {
  const result = await bookService.aggregate2();
  res.json(result);
});

router.get("/aggregate3", async (req, res) => {
  const result = await bookService.aggregate3();
  res.json(result);
});

router.get("/aggregate4", async (req, res) => {
  const result = await bookService.aggregate4();
  res.json(result);
});

export default router;