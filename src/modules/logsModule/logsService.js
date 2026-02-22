import { db } from "../../db/db.connection.js";
import { ObjectId } from "mongodb";
export const createLogsCappedCollection = async () => {
  try {
    await db.createCollection("logs", {
      capped: true,
      size: 1048576, 
    });

    return { message: "Logs capped collection created" };

  } catch (err) {
    return { message: "Logs collection already exists" };
  }
};
export const insertLog = async (bookId, action) => {
  return await db.collection("logs").insertOne({
    bookId: new ObjectId(bookId),
    action
  });
};