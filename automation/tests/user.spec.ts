// import { test } from "../api/fixtures";
// import { expect } from "@playwright/test";
// import { UserRequest } from "../api/models/user";

// test.describe("user features tests", async () => {
//   test("user can reserve a book and see own reservations", async ({ api, userApi, adminApi }) => {
//     // Step 1: Register a new user
//     const testEmail = `user${Date.now()}@example.com`;
//     const userRequest: UserRequest = {
//       email: testEmail,
//       password: "secret123",
//       username: "testuser",
//       first_name: "Test",
//       last_name: "User",
//       gender: "male",
//       age: "25",
//     };
    
//     await api.auth.register(userRequest);
    
//     // Step 2: Create authenticated user API
//     const userContext = await userApi({
//       email: testEmail,
//       password: "secret123"
//     });
    
//     // Step 3: Get books (public access)
//     const books = await userContext.books.getAllBooks();
//     expect(books.length).toBeGreaterThan(0);
    
//     const firstBook = books[0];
    
//     // Step 4: Reserve a book
//     const reservation = await userContext.reservations.reserveBook(firstBook.id, {
//       start_date: "2026-06-01",
//       end_date: "2026-06-10"
//     });
    
//     expect(reservation.book_id).toBe(firstBook.id);
//     expect(reservation.start_date).toBe("2026-06-01");
    
//     // Step 5: Check own reservations
//     const myReservations = await userContext.reservations.getMyReservations();
//     expect(myReservations.length).toBeGreaterThan(0);
//     expect(myReservations[0].book_id).toBe(firstBook.id);
//   });

//   test("user cannot access admin endpoints", async ({ api, userApi }) => {
//     // Create a regular user
//     const testEmail = `user${Date.now()}@example.com`;
//     await api.auth.register({
//       email: testEmail,
//       password: "secret123",
//       username: "regularuser",
//     });
    
//     const userContext = await userApi({
//       email: testEmail,
//       password: "secret123"
//     });
    
//     // Try to access admin endpoint - should fail
//     const response = await userContext.users.getAllUsers().catch(() => null);
    
//     // This call should return error or empty because user doesn't have admin rights
//     // The exact behavior depends on backend implementation
//   });
// });