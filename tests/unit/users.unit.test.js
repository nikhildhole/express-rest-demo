describe("User Data Operations", () => {
  let users;

  beforeEach(() => {
    users = [
      { id: 1, name: "John Doe", email: "john@example.com" },
      { id: 2, name: "Jane Smith", email: "jane@example.com" },
    ];
  });

  test("should add a new user", () => {
    const newUser = { id: 3, name: "Alice", email: "alice@example.com" };
    users.push(newUser);
    expect(users.length).toBe(3);
    expect(users[2]).toMatchObject(newUser);
  });

  test("should find a user by ID", () => {
    const user = users.find((u) => u.id === 1);
    expect(user.name).toBe("John Doe");
  });

  test("should update a user", () => {
    const user = users.find((u) => u.id === 2);
    user.name = "Jane Updated";
    expect(user.name).toBe("Jane Updated");
  });

  test("should delete a user", () => {
    const index = users.findIndex((u) => u.id === 1);
    users.splice(index, 1);
    expect(users.length).toBe(1);
  });
});
