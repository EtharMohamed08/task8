import { db } from "../../db/db.connection.js";

export const createAuthor = async (name, nationality) => {
  return await db.collection("authors").insertOne({
    name,
    nationality,
  });
};