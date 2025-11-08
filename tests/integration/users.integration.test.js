const request = require("supertest");
const app = require("../../app");

describe("Integration Tests - Users API", () => {
  it("GET /api/users → should return all users", async () => {
    const res = await request(app).get("/api/users");
    expect(res.statusCode).toBe(200);
    expect(res.body).toBeInstanceOf(Array);
  });

  it("POST /api/users → should create a user", async () => {
    const res = await request(app)
      .post("/api/users")
      .send({ name: "Alice", email: "alice@example.com" });
    expect(res.statusCode).toBe(201);
    expect(res.body.user.name).toBe("Alice");
  });

  it("GET /api/users/:id → should return user by ID", async () => {
    const res = await request(app).get("/api/users/1");
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty("name");
  });

  it("PUT /api/users/:id → should update user", async () => {
    const res = await request(app)
      .put("/api/users/1")
      .send({ name: "Updated User" });
    expect(res.statusCode).toBe(200);
    expect(res.body.user.name).toBe("Updated User");
  });

  it("DELETE /api/users/:id → should delete user", async () => {
    const res = await request(app).delete("/api/users/2");
    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe("User deleted");
  });
});
