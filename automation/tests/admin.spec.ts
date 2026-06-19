// import { test } from "../api/fixtures";
// import { UserRequest, UserRsponce } from "../api/models/user";
// import { expect } from "@playwright/test";

// test.describe("admin features tests", async () => {
//   test("should allow admin to see all users", async ({ adminApi }) => {
//     // adminApi already has admin token for all services
//     const users = await adminApi.users.getAllUsers();
    
//     expect(users).toBeInstanceOf(Array);
//     expect(users.length).toBeGreaterThan(0);
//     console.log(`Found ${users.length} users`);
//   });

//   test("should allow admin to add and delete books", async ({ adminApi }) => {
//     // Add a book
//     const addResponse = await adminApi.books.addBook({
//       title: "Test Book",
//       author: "Test Author",
//       description: null,
//       pages: 100,
//       year: 2026,
//       copies: 5,
//       avg_rating: 0
//     });
    
//     expect(addResponse.ok()).toBeTruthy();
//     const newBook = await addResponse.json();
//     expect(newBook.title).toBe("Test Book");
    
//     // Delete the book
//     const deleteResponse = await adminApi.books.deleteBook(newBook.id);
//     expect(deleteResponse.status()).toBe(204);
//   });

//   test("should allow admin to view all reservations", async ({ adminApi }) => {
//     const reservations = await adminApi.reservations.getAllReservations();
    
//     expect(reservations).toBeInstanceOf(Array);
//   });
// });
