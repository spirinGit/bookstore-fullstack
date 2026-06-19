# Basic TypeScript Express API with JWT roles

Endpoints:

**Auth:**
- `POST /auth/register` { email, password, username?, role?, first_name?, last_name?, gender?, age? }
- `POST /auth/login` { email, password } -> { token, user }

**Users:**
- `GET /users` (admin only) - list all users

**Books:**
- `GET /books` - list all books
- `GET /books/:id` - get book by ID
- `POST /books` (admin only) { title, description?, author?, pages?, year?, copies?, avg_rating? }
- `PUT /books/:id` (admin only) { title?, description?, author?, pages?, year?, copies?, avg_rating? }
- `DELETE /books/:id` (admin only)

**Reservations:**
- `POST /reservations/books/:id/reserve` (user/admin) { start_date, end_date }
- `GET /reservations/my` (user/admin) - my reservations
- `GET /reservations` (admin only) - all reservations
- `GET /reservations/users` (admin only) - users with reservations

Quick start:

```bash
cp .env.example .env
# edit JWT_SECRET in .env
npm install
npm run dev
```
