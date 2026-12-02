import mongoose from "mongoose";

const TEST_MONGO_URI = process.env.MONGO_URI ?? "mongodb://localhost:27017/sih25033_test";

beforeAll(async () => {
  if (mongoose.connection.readyState === 0) {
    await mongoose.connect(TEST_MONGO_URI);
    console.log("🔌 Test DB connected via setupFilesAfterEnv");
  }
});
