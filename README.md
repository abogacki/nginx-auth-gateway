# Express Load Balancer

A microservices architecture demonstration with Nginx load balancing, authentication service, and user service.

## Project Overview

This project demonstrates a microservices architecture with the following components:

- **Load Balancer (Nginx)**: Routes requests to appropriate services and handles authentication
- **Auth Service**: Handles user authentication (login, logout, token verification)
- **Users Service**: Provides user-related functionality with horizontal scaling (2 instances)
- **Swagger UI Service**: Consolidated API documentation for all services

## Architecture

```
                                 ┌─────────────────┐
                                 │                 │
                         ┌──────▶│  Auth Service   │
                         │       │                 │
                         │       └─────────────────┘
                         │
┌─────────────┐    ┌─────────────────┐    ┌─────────────────┐
│             │    │                 │    │                 │
│   Client    │───▶│  Load Balancer  │───▶│  Users Service  │ (2 instances)
│             │    │     (Nginx)     │    │                 │
└─────────────┘    └─────────────────┘    └─────────────────┘
                         │
                         │       ┌─────────────────┐
                         │       │                 │
                         └──────▶│  Swagger UI     │
                                 │                 │
                                 └─────────────────┘
```

## Features

- **Load Balancing**: Nginx distributes traffic across multiple service instances
- **Authentication Flow**: Token-based authentication with cookie storage
- **API Documentation**: OpenAPI/Swagger documentation for all services
- **Service Discovery**: Nginx automatically routes to appropriate service instances

## Getting Started

### Prerequisites

- Docker and Docker Compose
- Node.js (for local development)

### Installation

1. Clone this repository
```bash
git clone <repository-url>
cd express-load-balancer
```

2. Start the services using Docker Compose
```bash
docker-compose up
```

## Service Endpoints

### Load Balancer (Port 80)

- **Public entry point**: Only the load balancer is exposed to the outside world
- Routes requests to appropriate services based on path
- Handles authentication verification for protected routes

### Auth Service (Internal)

- POST `/auth/login` - User login
- GET `/auth/verify` - Verify authentication token
- POST `/auth/logout` - User logout
- GET `/auth/health` - Health check
- GET `/auth/openapi.json` - OpenAPI specification

### Users Service (Internal)

- GET `/users/me` - Get current user information (protected route)
- GET `/users/health` - Health check
- GET `/users/openapi.json` - OpenAPI specification

### Swagger UI (Internal)

- `/docs/` - API documentation for all services
- GET `/docs/spec/:service` - Get OpenAPI spec for a specific service

## Development

Each service can be developed independently. The services are configured to run in development mode with hot reloading.

```bash
# Start all services
docker-compose up

# Start a specific service
docker-compose up auth-service
```

