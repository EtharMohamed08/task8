import { db } from "../../db/db.connection.js"


export const createBookCollection=async(data)=>{
 await db.createCollection("books", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["title"],
      properties: {
        title: {
          bsonType: "string",
          minLength: 1
        }
      }
    }
  }
})
}

export const createBook=async(title )=>{
   return await db.collection("books").insertOne({ title })
 
}


export const createTitleIndex = async () => {
  return await db.collection("books").createIndex({ title: 1 });
};

export const insertOneBook = async (data) => {
  return await db.collection("books").insertOne(data);
};

export const insertManyBooks = async (data) => {
  return await db.collection("books").insertMany(data);
};

export const updateFutureYear = async (title) => {
  return await db.collection("books").updateOne(
    { title },
    { $set: { year: 2022 } }
  );
};
export const findByTitle = async (title) => {
  return await db.collection("books").findOne({ title });
};

export const findByYearRange = async (from, to) => {
  return await db.collection("books")
    .find({ year: { $gte: +from, $lte: +to } })
    .toArray();
};

export const findByGenre = async (genres) => {
  return await db.collection("books")
    .find({ genres: genres })
    .toArray();
};

export const skipLimitBooks = async () => {
  return await db.collection("books")
    .find()
    .sort({ year: -1 })
    .skip(2)
    .limit(3)
    .toArray();
};

export const yearInteger = async () => {
  return await db.collection("books")
    .find({ year: { $type: "int" } })
    .toArray();
};

export const excludeGenres = async () => {
  return await db.collection("books")
    .find({
      genres: { $nin: ["Horror", "Science Fiction"] }
    })
    .toArray();
};

export const deleteBeforeYear = async (year) => {
  return await db.collection("books")
    .deleteMany({ year: { $lt: +year } });
};

export const aggregate1 = async () => {
  return await db.collection("books")
    .aggregate([
      { $match: { year: { $gt: 2000 } } },
      { $sort: { year: -1 } }
    ])
    .toArray();
};

export const aggregate2 = async () => {
  return await db.collection("books")
    .aggregate([
      { $match: { year: { $gt: 2000 } } },
      { $project: { _id: 0, title: 1, author: 1, year: 1 } }
    ])
    .toArray();
};

export const aggregate3 = async () => {
  return await db.collection("books")
    .aggregate([{ $unwind: "$genres" }])
    .toArray();
};

export const aggregate4 = async () => {
  return await db.collection("books")
    .aggregate([
      {
        $lookup: {
          from: "logs",
          localField: "_id",
          foreignField: "bookId",
          as: "bookDetails"
        }
      }
    ])
    .toArray();
};