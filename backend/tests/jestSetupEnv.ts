// Runs once per worker BEFORE any module is imported.
process.env["MONGO_URI"] ??= "mongodb://localhost:27017/sih25033_test";
process.env["NODE_ENV"] = "test";
process.env["JWT_ACCESS_SECRET"] ??= "ci_test_jwt_access_secret_key_change_in_prod";
process.env["JWT_REFRESH_SECRET"] ??= "ci_test_jwt_refresh_secret_key_change_in_prod";
