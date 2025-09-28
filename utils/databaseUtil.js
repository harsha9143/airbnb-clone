const mongo = require("mongodb");
const MongoClient = mongo.MongoClient;

const MONGO_URL =
  "mongodb+srv://harsha:harsha91437@practicemongodb.b6eh6ql.mongodb.net/?retryWrites=true&w=majority&appName=PracticeMongoDB";

let _db;

const mongoConnect = (callback) => {
  MongoClient.connect(MONGO_URL)
    .then((client) => {
      _db = client.db("airbnb"); // ✅ set _db first
      console.log("Connected to MongoDB!");
      callback(); // ✅ now safe to call
    })
    .catch((err) => {
      console.log("error occurred ", err);
      throw err;
    });
};

const getDB = () => {
  if (!_db) {
    throw new Error("Mongo DB not connected");
  }
  return _db;
};

exports.getDB = getDB;
exports.mongoConnect = mongoConnect;
