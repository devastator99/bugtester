const request = require("supertest");
const app = require("./server");

describe("BugTracker API", () => {
  test("POST /bugs creates a new bug", async () => {
    const res = await request(app)
      .post("/bugs")
      .send({ title: "Login fails", severity: "high" });
    expect(res.statusCode).toBe(201);
    expect(res.body.title).toBe("Login fails");
  });

  test("GET /bugs lists all bugs", async () => {
    const res = await request(app).get("/bugs");
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  test("PUT /bugs updates a bug", async () => {
    const res = await request(app)
      .put("/bugs/1")
      .send({ status: "resolved" });
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe("resolved");
  });

  test("DELETE /bugs removes a bug", async () => {
    const res = await request(app).delete("/bugs/1");
    expect(res.statusCode).toBe(204);
  });
});
