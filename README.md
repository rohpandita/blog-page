<h1 align="center">📝 Blog Page — Backend API</h1>

<p align="center">
  A RESTful blogging platform backend built with <b>NestJS</b>, <b>TypeORM</b> and <b>JWT authentication</b>.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/NestJS-E0234E?style=for-the-badge&logo=nestjs&logoColor=white" alt="NestJS" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/TypeORM-FE0803?style=for-the-badge&logo=typeorm&logoColor=white" alt="TypeORM" />
  <img src="https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white" alt="JWT" />
  <img src="https://img.shields.io/badge/Passport-34E27A?style=for-the-badge&logo=passport&logoColor=black" alt="Passport" />
  <img src="https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express" />
  <img src="https://img.shields.io/badge/Vitest-6E9F18?style=for-the-badge&logo=vitest&logoColor=white" alt="Vitest" />
  <img src="https://img.shields.io/badge/Yarn-2C8EBB?style=for-the-badge&logo=yarn&logoColor=white" alt="Yarn" />
</p>

> 🚧 **Work in progress.** This repository currently contains the **backend** only. The frontend will be added later to make it a full-stack application.

---

## 📖 About

**Blog Page** is the backend for a blogging platform where users can sign up, log in, write articles, organise them with tags, comment on articles and save their favourites. It's built with NestJS's modular architecture: each feature (users, auth, articles, tags, comments, favourites) is its own module with a controller, service, entity and DTOs.

### ✨ Features

- 🔐 **JWT authentication.** Stateless login with signed access tokens (1h expiry) via Passport's JWT strategy
- 🔑 **Secure passwords.** Passwords are hashed with **bcrypt** (12 salt rounds) and never returned in responses
- 👤 **User management.** Register, view, update your profile (bio, avatar), change your password, delete your account
- 📰 **Articles.** Full CRUD with auto-generated URL **slugs**. Only the author can edit or delete an article
- 🏷️ **Tags.** Create and manage tags, attach many tags to many articles
- 💬 **Comments.** Logged-in users can comment on articles (up to 5,000 characters). Only the comment's author can edit or delete it, and comments are listed newest first
- ⭐ **Favourites.** Logged-in users can favourite and unfavourite articles, list their favourites, and check whether an article is favourited. Duplicates are rejected
- 🗄️ **Primary/replica databases.** Writes go to the primary DB and reads go to a replica, so reads scale separately
- ✅ **Request validation.** DTOs validated with `class-validator`, with unknown fields rejected (`whitelist` + `forbidNonWhitelisted`)
- 🧬 **Database migrations.** Schema changes are managed with TypeORM migrations
- 📈 **Observability.** Tracing, metrics and error telemetry through `@nestjs/observe`

---

## 🛠️ Tech Stack

| Category | Technology |
|---|---|
| **Framework** | [NestJS](https://nestjs.com/) v12 (Express platform) |
| **Language** | TypeScript (ES modules) |
| **Runtime** | Node.js |
| **Database** | PostgreSQL (`pg` driver) |
| **ORM** | TypeORM, with migrations and a primary/replica setup |
| **Authentication** | JWT (`@nestjs/jwt`), Passport (`@nestjs/passport`, `passport-jwt`) |
| **Password hashing** | bcrypt |
| **Validation** | class-validator, class-transformer, `@nestjs/mapped-types` |
| **Configuration** | `@nestjs/config` (environment variables) |
| **Utilities** | slugify, RxJS |
| **Observability** | `@nestjs/observe` |
| **Testing** | Vitest, Supertest, `@nestjs/testing` |
| **Code quality** | Oxlint, Prettier |
| **Package manager** | Yarn |

---

## 📂 Project Structure

```
src/
├── auth/                 # Login, JWT strategy and guard
│   ├── dto/
│   ├── guards/
│   └── strategies/
├── users/                # User CRUD and password change
│   └── dto/
├── articles/             # Article CRUD, slugs, tags relation
│   └── dto/
├── tag/                  # Tag CRUD
│   └── dto/
├── comments/             # Comments on articles (author-only edit/delete)
│   └── dto/
├── favourites/           # Favourite / unfavourite articles
├── config/
│   └── database.config.ts   # Primary and replica TypeORM data sources
├── app.module.ts
└── main.ts
test/                     # End-to-end tests
```

---

## 🗃️ Data Model

```
User 1 ──── * Article   * ──── * Tag      (article_tags join table)
User 1 ──── * Comment   * ──── 1 Article
User 1 ──── * Favourite * ──── 1 Article  (unique per user + article)
```

- **User**: `id`, `username`, `email`, `password` (hashed), `bio`, `image`
- **Article**: `id`, `slug` (unique), `title`, `description`, `body`, `author`, `tags`, `createdAt`, `updatedAt`
- **Tag**: `id`, `name` (unique)
- **Comment**: `id`, `body`, `author`, `article`, `createdAt`, `updatedAt`. Deleted along with its user or article
- **Favourite**: `id`, `user`, `article`, `createdAt`. Unique per user and article, and deleted along with its user or article

---

## 🔌 API Endpoints

### Auth
| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/auth/login` | Log in with email and password, returns `access_token` |

### Users
| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/users` | Register a new user |
| `GET` | `/users` | List all users |
| `GET` | `/users/:id` | Get a user by ID |
| `PATCH` | `/users/:id` | 🔒 Update your own username, bio or image |
| `PATCH` | `/users/:id/password` | 🔒 Change your own password |
| `DELETE` | `/users/:id` | 🔒 Delete your own account |

### Articles
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `POST` | `/articles` | 🔒 JWT | Create an article |
| `GET` | `/articles` | | List all articles (with author and tags) |
| `GET` | `/articles/:id` | | Get an article by ID |
| `PATCH` | `/articles/:id` | 🔒 JWT (author only) | Update an article |
| `DELETE` | `/articles/:id` | 🔒 JWT (author only) | Delete an article |

### Tags
| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/tags` | 🔒 Create a tag |
| `GET` | `/tags` | List all tags |
| `GET` | `/tags/:id` | Get a tag by ID |
| `PATCH` | `/tags/:id` | 🔒 Update a tag |
| `DELETE` | `/tags/:id` | 🔒 Delete a tag |

### Comments
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `POST` | `/articles/:articleId/comments` | 🔒 JWT | Add a comment to an article |
| `GET` | `/articles/:articleId/comments` | | List an article's comments (newest first) |
| `GET` | `/comments/:id` | | Get a comment by ID |
| `PATCH` | `/comments/:id` | 🔒 JWT (author only) | Edit a comment |
| `DELETE` | `/comments/:id` | 🔒 JWT (author only) | Delete a comment |

### Favourites
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `POST` | `/articles/:articleId/favourite` | 🔒 JWT | Favourite an article |
| `DELETE` | `/articles/:articleId/favourite` | 🔒 JWT | Remove an article from favourites |
| `GET` | `/articles/:articleId/favourite` | 🔒 JWT | Check whether you've favourited an article (`true`/`false`) |
| `GET` | `/favourites` | 🔒 JWT | List your favourited articles |

Protected routes expect this header:
```
Authorization: Bearer <access_token>
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v20+)
- Yarn
- A SQL database such as PostgreSQL or MySQL (a primary, plus an optional read replica)

### Installation

```bash
git clone https://github.com/rohpandita/blog-page.git
cd blog-page
yarn install
```

### Environment variables

Copy `.env.example` to `.env` and fill in your values:

```env
PORT=3000

DB_TYPE=postgres
DB_HOST=localhost
DB_PORT1=5432        # primary database port
DB_PORT2=5433        # replica database port
DB_USERNAME=your_db_user
DB_PASSWORD=your_db_password
DB_DATABASE=blog_page

JWT_SECRET=your_super_secret_key
```

### Database migrations

```bash
yarn db:generate   # generate a migration from entity changes
yarn db:migrate    # run pending migrations
```

### Run the app

```bash
yarn start:dev     # development (watch mode)
yarn start         # standard
yarn build && yarn start:prod   # production
```

### Tests and linting

```bash
yarn test          # unit tests
yarn test:e2e      # end-to-end tests
yarn test:cov      # coverage
yarn lint          # oxlint
yarn format        # prettier
```

---

## 🗺️ Roadmap

- [x] Project setup with NestJS and TypeORM
- [x] Primary/replica database configuration
- [x] User module (CRUD and password change)
- [x] JWT authentication with Passport
- [x] Tags module
- [x] Articles module with slugs and tags
- [x] `User` entity
- [x] Wire the Auth and Articles modules into `AppModule`
- [x] Protect user and tag routes with guards (owner-only edits)
- [x] Comments module (author-only edit/delete)
- [x] Favourites module
- [ ] Following authors
- [ ] Pagination and filtering for articles
- [ ] Swagger/OpenAPI documentation
- [ ] **Frontend** (coming soon), making this a full-stack app
- [ ] Docker and deployment

---

## 👨‍💻 Author

**Rohit Pandita**

⭐ If you find this project interesting, consider giving it a star!
