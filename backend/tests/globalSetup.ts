// globalSetup runs in its own process BEFORE jest workers start.
// setupFiles (jestSetupEnv.ts) only runs inside workers.
// So we must ensure MONGO_URI and test JWT secrets are set here as well.
const TEST_MONGO_URI = process.env.MONGO_URI ?? "mongodb://localhost:27017/sih25033_test";
process.env.MONGO_URI = TEST_MONGO_URI;
process.env.NODE_ENV = "test";
process.env.JWT_ACCESS_SECRET ??= "ci_test_jwt_access_secret_key_change_in_prod";
process.env.JWT_REFRESH_SECRET ??= "ci_test_jwt_refresh_secret_key_change_in_prod";

import mongoose from "mongoose";

export default async function globalSetup(): Promise<void> {
  await mongoose.connect(TEST_MONGO_URI);
  const db = mongoose.connection.db;
  if (db) {
    const collections = await db.listCollections().toArray();
    for (const col of collections) {
      await db.collection(col.name).deleteMany({});
    }
  }
  await mongoose.disconnect();
  console.log("✅ Test DB cleared (sih25033_test)");
}
