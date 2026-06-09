# DevFlow

A modern project management platform inspired by Jira, Linear, and GitHub Projects.

DevFlow helps teams manage organizations, projects, sprints, tasks, and collaboration through a clean and scalable architecture built with Spring Boot and React.

---

## Features

### Authentication & Security

* JWT Authentication
* Secure Login & Registration
* Password Encryption with BCrypt
* Role-Based Access Control (RBAC)
* Protected Routes
* Spring Security Integration

### Organization Management

* Create Organizations
* Join Organizations
* Organization-based Workspaces
* Multi-user Collaboration

### Team Management

* Create Teams
* Assign Users to Teams
* Team-based Organization Structure

### Project Management

* Create Projects
* Update Projects
* Archive Projects
* Project Status Tracking

Project statuses:

* PLANNING
* ACTIVE
* ON_HOLD
* COMPLETED

### Sprint Management

* Create Sprints
* Start Sprint
* Complete Sprint
* Sprint Goals
* Sprint Timeline Tracking

Sprint statuses:

* PLANNED
* ACTIVE
* COMPLETED

### Task Management

* Create Tasks
* Assign Tasks
* Story Points
* Priority Management
* Sprint Association

Task statuses:

* TODO
* IN_PROGRESS
* CODE_REVIEW
* TESTING
* DONE

Task priorities:

* LOW
* MEDIUM
* HIGH
* CRITICAL

### Task Workflow Validation

Supported transitions:

TODO
→ IN_PROGRESS

IN_PROGRESS
→ CODE_REVIEW

CODE_REVIEW
→ TESTING
→ IN_PROGRESS

TESTING
→ DONE

Invalid transitions are blocked automatically.

### Comments

* Add Comments to Tasks
* Activity Tracking
* Team Collaboration

---

## Tech Stack

### Backend

* Java 21+
* Spring Boot
* Spring Security
* Spring Data JPA
* Hibernate
* PostgreSQL
* JWT Authentication
* Lombok
* Maven
* MapStruct

### Frontend

* React
* TypeScript
* Vite
* Tailwind CSS
* ShadCN UI
* Zustand
* TanStack Query
* Axios

---

## Project Structure

### Backend

```text
backend
│
├── auth
├── common
├── config
├── organization
├── project
├── security
├── sprint
├── task
├── team
├── user
└── resources
```

### Frontend

```text
frontend
│
├── components
├── hooks
├── lib
├── routes
├── stores
└── services
```

---

## Database Entities

### User

* id
* name
* email
* password
* role
* organization

### Organization

* id
* name
* slug
* plan

### Team

* id
* name
* organization

### Project

* id
* name
* description
* status
* organization

### Sprint

* id
* name
* goal
* startDate
* endDate
* status
* project

### Task

* id
* taskKey
* title
* description
* storyPoints
* priority
* status
* sprint
* assignee

### TaskComment

* id
* task
* user
* content
* createdAt

---

## API Modules

### Authentication

```http
POST /api/auth/register
POST /api/auth/login
```

### Organizations

```http
POST /api/organizations
GET  /api/organizations
GET  /api/organizations/{id}
```

### Teams

```http
POST /api/teams
GET  /api/teams
GET  /api/teams/{id}
```

### Users

```http
PUT /api/users/{userId}/organization/{organizationId}
```

### Projects

```http
POST /api/projects
GET  /api/projects
GET  /api/projects/{id}
GET  /api/projects/organization/{organizationId}
PUT  /api/projects/{id}
PATCH /api/projects/{id}/archive
```

### Sprints

```http
POST /api/sprints
GET  /api/sprints/project/{projectId}
PATCH /api/sprints/{id}/start
PATCH /api/sprints/{id}/complete
```

### Tasks

```http
POST /api/tasks

GET /api/tasks/sprint/{sprintId}

GET /api/tasks/assignee/{userId}

PATCH /api/tasks/{id}/status

PATCH /api/tasks/{id}/assign
```

### Comments

```http
POST /api/tasks/{id}/comments
```

---

## Running Locally

### Backend

Navigate to backend:

```bash
cd backend
```

Configure PostgreSQL:

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/devflow
spring.datasource.username=postgres
spring.datasource.password=your_password
```

Run:

```bash
mvn spring-boot:run
```

Backend:

```text
http://localhost:8081
```

Swagger:

```text
http://localhost:8081/swagger-ui/index.html
```

---

### Frontend

Navigate to frontend:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Create:

```env
VITE_API_BASE_URL=http://localhost:8081/api
```

Run:

```bash
npm run dev
```

Frontend:

```text
http://localhost:8080
```

---

## Role Based Access

### ADMIN

* Full System Access
* Manage Organizations
* Manage Teams
* Manage Users
* Manage Projects
* Manage Sprints
* Manage Tasks

### MANAGER

* Manage Projects
* Manage Sprints
* Create Tasks
* Assign Tasks
* Monitor Team Progress

### DEVELOPER

* View Assigned Work
* Update Task Status
* Add Comments

### VIEWER

* Read-only Access

---

## Future Roadmap

### Week 4

* Professional React Frontend
* Dashboard
* Kanban Board
* Sprint Board
* Comments UI
* RBAC UI

### Week 5

* WebSockets
* Real-time Task Updates
* Real-time Comments
* Notifications

### Week 6

* File Attachments
* Activity Logs
* Audit Trails

### Week 7

* CI/CD Pipeline
* Docker
* Deployment

---

## Inspiration

* Jira
* Linear
* GitHub Projects

---

## Author

Tisha Parmar

Built as a full-stack project management platform to learn enterprise-level backend architecture, Spring Security, RBAC, JWT authentication, project management workflows, and modern React frontend development.
