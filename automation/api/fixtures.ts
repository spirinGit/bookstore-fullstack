import { test as base } from "@playwright/test";
import { ADMIN } from "./config";
import { Admin } from "./roles/admin";
import { User } from "./roles/user";
import { generateUserRequest } from "./utils/userGenerator";

export const test = base.extend<{ admin: Admin; user: User }>({
  admin: async ({}, use) => {
    const admin = await Admin.create(ADMIN.email, ADMIN.password);
    await use(admin);
    await admin.dispose();
  },
  user: async ({}, use) => {
    const user = await User.registerAndLogin(generateUserRequest());
    await use(user);
    await user.dispose();
  },
});