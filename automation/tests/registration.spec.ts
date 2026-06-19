// import { expect } from '@playwright/test';
// import { test } from '../api/fixtures';
// import {UserRequest, UserRsponce, } from '../api/models/user'
// import { BASE_URL } from '../api/config';
// import { generateUserRequest } from '../api/utils/userGenerator';

// test.describe('login/registration tests', async() => {
// test("should possible to registrate new user", async ({ page }) => {
//   let userRequest: UserRequest = generateUserRequest();

//   let userRsponce: UserRsponce = {
//     email: userRequest.email,
//     username: userRequest.username,
//     first_name: userRequest.first_name,
//     last_name: userRequest.last_name,
//     gender: userRequest.gender,
//     age: userRequest.age,
//     role: 'user'
//   };

//   let json: UserRsponce = await api.auth.register(userRequest);
//   expect(json).toMatchObject(userRsponce);
// });

// test("should possible to login and get token", async ({ page, api }) => {
//   let userRequest: UserRequest = generateUserRequest();

//   await api.auth.register(userRequest);
//   let token: string = await api.auth.login({
//     email: userRequest.email,
//     password: userRequest.password,
//   });
//   expect(token).toBeTruthy();
//   expect(typeof token).toBe("string");
//   expect(token.length).toBeGreaterThan(10);
// });

// test("should not allow login with wrong credentials", async ({ page, api }) => {
//   const userRequest: UserRequest = generateUserRequest();

//   await api.auth.register(userRequest);

//   const resp = await page.request.post(`${BASE_URL}/auth/login`, {
//     data: JSON.stringify({ email: userRequest.email, password: 'wrong-password' }),
//     headers: { 'Content-Type': 'application/json' },
//   });

//   expect(resp.status()).toBe(401);
//   const body = await resp.json();
//   expect(body).toHaveProperty('error');
//   expect(body.error).toBe('invalid credentials');
// });

// test("should not allow duplicate registration", async ({ page, api }) => {
//   const userRequest: UserRequest = generateUserRequest();

//   // first registration should succeed
//   await api.auth.register(userRequest);

//   // second registration with same email should return 409
//   const resp = await page.request.post(`${BASE_URL}/auth/register`, {
//     data: JSON.stringify(userRequest),
//     headers: { 'Content-Type': 'application/json' },
//   });

//   expect(resp.status()).toBe(409);
//   const body = await resp.json();
//   expect(body).toHaveProperty('error');
//   expect(body.error).toBe('email exists');
// });
// });
