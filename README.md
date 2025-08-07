# Analog.js Authentication Example with JWT

This project is a demonstration of how to implement a complete authentication flow in an [Analog.js](https://analogjs.org) application. It includes client-side route protection, server-side middleware, and JWT (JSON Web Token) based authentication using `httpOnly` cookies.

## Features

- **Full-Stack Authentication:** A complete example of authentication from the client to the server.
- **JWT-Based:** Uses JSON Web Tokens for secure authentication.
- **`httpOnly` Cookies:** Stores the JWT in an `httpOnly` cookie for enhanced security.
- **Route Protection:** Demonstrates how to protect client-side routes using `canActivate` guards.
- **Server Middleware:** Shows how to protect server-side API routes with middleware.
- **Fake User Service:** Includes a fake user service for easy demonstration without a database.

## Setup

1.  **Install dependencies:**

    ```bash
    npm install
    ```

2.  **Create an environment file:**

    Create a `.env` file in the root of the project. This file is used to store environment variables.

3.  **Add a JWT Secret:**

    In your `.env` file, add a `JWT_SECRET`. This is a secret key used to sign the JWTs. You can generate a random string for this.

    ```
    JWT_SECRET=your-super-secret-and-long-string
    ```

## Development

Run the development server:

```bash
npm start
```

Navigate to `http://localhost:5173/`. The application will automatically reload if you change any of the source files.

### Demo Credentials

To test the authentication flow, use the following credentials:

-   **Email:** `vip@club.com`
-   **Password:** `password123`

Log in with these credentials to access the protected `/profile` page.

## Key Files and Project Structure

Here are the key files involved in the authentication flow:

-   `src/app/app.config.ts`: Configures the application routes and protects the `/profile` route with the `authGuard`.
-   `src/app/auth.guard.ts`: The client-side route guard that checks if the user is authenticated before allowing access to a protected route.
-   `src/app/service/auth.service.ts`: The service that manages the user's authentication state on the client-side. It handles login, logout, and checking the authentication status.
-   `src/server/middleware/auth.ts`: The server-side middleware that protects API routes. It checks for a valid JWT in the `auth_token` cookie.
-   `src/server/routes/api/auth/login.post.ts`: The API route for logging in. It verifies the user's credentials, generates a JWT, and sets it as an `httpOnly` cookie.
-   `src/server/routes/api/auth/logout.post.ts`: The API route for logging out. It clears the `auth_token` cookie.
-   `src/server/routes/api/profile.get.ts`: A protected API route that returns the user's profile information if they are authenticated.

## Build

Run `npm run build` to build the client/server project. The client build artifacts are located in the `dist/analog/public` directory. The server for the API build artifacts are located in the `dist/analog/server` directory.

## Test

Run `npm run test` to run unit tests with [Vitest](https://vitest.dev).

## Community

-   Visit and Star the [GitHub Repo](https://github.com/analogjs/analog)
-   Join the [Discord](https://chat.analogjs.org)
-   Follow us on [Twitter](https://twitter.com/analogjs)
-   Become a [Sponsor](https://github.com/sponsors/brandonroberts)
