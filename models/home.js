const mongoose = require("mongoose");

const homeSchema = mongoose.Schema({
  name: { type: String, required: true },
  cost: { type: Number, required: true },
  location: { type: String, required: true },
  rating: { type: Number, required: true },
  image: String,
  description: String,
});

// homeSchema.pre("findOneAndDelete", async function (next) {
//   const homeId = this.getQuery()._id;
//   console.log("Delete called", homeId);
//   await favourite.deleteMany({ homeId: homeId });
//   next();
// });

module.exports = mongoose.model("Home", homeSchema);

// module.exports = class Home {
//   constructor(name, cost, location, rating, image, description) {
//     this.name = name;
//     this.cost = cost;
//     this.location = location;
//     this.rating = rating;
//     this.image = image;
//     this.description = description;
//   }

//   save() {}

//   static fetchAll() {}

//   static findById(homeId) {}

//   static deleteHomeById(homeId) {}
// };
