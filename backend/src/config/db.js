const mongoose = require("mongoose");
const { DB_NAME } = require("../constants");

const connectToDB = async () => {
  try {
    let connectionInstance = await mongoose.connect(
      `${process.env.MONGO_URI}/${DB_NAME}`,
    );

    if (connectionInstance) {
      console.log(`Connected to db`);
    }
  } catch (error) {
    console.log("error in connection to db: ", error);
  }
};

module.exports = connectToDB;
