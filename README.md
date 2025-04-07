# L (X-Clone): A Full-Stack Social Experience

Welcome to **X-Clone**, a social media platform built to replicate the core experience of X. This project focuses on real-time engagement, sleek UI, and a robust containerized architecture.

## Features

* **Authentication:** Secure user management via [Clerk](https://clerk.com/).
* **The "Feed":** A dynamic timeline featuring posts from users you follow.
* **Core Interactions:** Post, Like, Repost, and Follow functionality.
* **Smart Discovery:** Account suggestions to help users build their network.
* **Responsive UI:** An X-inspired interface that looks great on any device.
* **Real-time Notifications:** Instant alerts for likes, follows, and interactions powered by Socket.io.
* **Rich Media:** Image and video uploads with automatic optimization and CDN delivery via ImageKit.

---

## 🛠 Tech Stack

* **Framework:** Next.js (Node.js 24 Alpine)
* **Database:** MySQL 8.0
* **ORM:** Prisma
* **Auth:** Clerk
* **Realtime:** Socket.io
* **Storage:** ImageKit
* **Containerization:** Docker & Docker Compose

---

## 🚦 Prerequisites

Before you start, ensure you have the following installed:

* [Docker Desktop](https://www.docker.com/products/docker-desktop/)
* A [Clerk](https://clerk.com/) and [ImageKit](https://imagekit.io) account for API keys.
* (Optional) [Node.js 24+](https://nodejs.org/) for local development outside Docker.

---

## Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/x-clone.git
cd x-clone

```

### 2. Configure Environment Variables

Create a `.env` file in the root directory and populate it with your credentials:

```env
# Database Configuration (Used by Prisma)
DATABASE_URL="mysql://root:rootpassword@localhost:3306/mydb"

# Clerk Authentication
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
SIGNING_SECRET=whsec_...

# Image/Storage (e.g., ImageKit)
NEXT_PUBLIC_PUBLIC_KEY=
NEXT_PUBLIC_URL_ENDPOINT=
PRIVATE_KEY=

```

> [!IMPORTANT]
> In the `docker-compose.yml`, the `DATABASE_URL` for the **app service** is automatically handled to point to the `mysql_db` container. If you run the app locally (not in Docker), use `localhost` instead of `mysql_db`.

### 3. Spin up with Docker

The easiest way to get started is using Docker Compose. This will set up your MySQL database, run migrations, seed the database, and start the app.

```bash
docker-compose up --build

```

The application will be available at **`http://localhost:3000`**.