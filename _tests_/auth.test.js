const request = require("supertest");
const app = require("../src/app"); // your express app
const mongoose = require("mongoose");
const User = require("../src/models/User");

describe("Auth Routes", () => {
  beforeAll(async () => {
    // Test DB connect already handled by app.js
    await User.deleteMany({}); // Clean users before tests
  });

  afterAll(async () => {
    await mongoose.connection.close();
  });

  it("should signup a new user", async () => {
    const res = await request(app).post("/api/auth/signup").send({
      name: "Bhavya",
      email: "bhavya@example.com",
      password: "123456",
    });

    expect(res.status).toBe(201);
    expect(res.body.message).toBe("User created successfully");
  }, 15000);

  it("should login an existing user", async () => {
    const res = await request(app).post("/api/auth/login").send({
      email: "bhavya@example.com",
      password: "123456",
    });

    expect(res.status).toBe(200);
    expect(res.body.message).toBe("Login successful");
    expect(res.body.token).toBeDefined();
  });
});
