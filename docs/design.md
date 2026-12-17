# Umoja Community – System Design Document

## 1. User Stories

The Umoja Community platform is designed to help people connect, share ideas and participate in communities based on common interests.

The following user stories describe the system's functionality:

1. As a user, I want to register an account so that I can access the platform.
2. As a member, I want to create a community so that people with similar interests can connect.
3. As a member, I want to view all available communities so that I can discover groups that interest me.
4. As a member, I want to search for communities by name so that I can quickly find a specific community.
5. As a member, I want to view community details so that I can understand its purpose before joining.
6. As a member, I want to join a community so that I can participate in its activities.
7. As an administrator, I want to manage communities so that inappropriate or inactive communities can be controlled.
8. As a member, I want to create posts and comments so that I can share information and interact with others.

## 2. Roles

The Umoja Community platform has two main user roles:

### 2.1 Admin

The Admin is responsible for managing the platform and ensuring that it operates properly.

Responsibilities:
- Manage registered users.
- Monitor and manage communities.
- Remove inappropriate content.
- Maintain a safe community environment.
- Oversee platform activities.

### 2.2 Member

A Member is a registered user who participates in the platform.

Responsibilities:
- Browse available communities.
- Search for communities.
- Create new communities.
- Join and leave communities.
- Share posts and comments.
- Interact with other members.

## 3. Entities

The platform consists of five main entities.

### 3.1 User

Represents a registered person using the platform.

Fields:
- id: Unique user identifier.
- fullName: User's full name.
- email: User's email address.
- password: Hashed account password.
- role: User's role (ADMIN or MEMBER).
- createdAt: Account creation date.

### 3.2 Community

Represents a group of people connected by a common interest or purpose.

Fields:
- id: Unique community identifier.
- name: Name of the community.
- description: Description of the community.
- type: Category or type of community.
- createdAt: Date the community was created.

### 3.3 Membership

Represents the relationship between a user and a community.

Fields:
- id: Unique membership identifier.
- userId: Identifier of the user.
- communityId: Identifier of the community.
- joinedAt: Date the user joined.
- status: Membership status (ACTIVE or INACTIVE).

### 3.4 Post

Represents content shared by a member within a community.

Fields:
- id: Unique post identifier.
- content: Text or information shared.
- userId: Identifier of the author.
- communityId: Identifier of the community.
- createdAt: Date the post was created.

### 3.5 Comment

Represents a response to a post.

Fields:
- id: Unique comment identifier.
- content: Comment text.
- userId: Identifier of the author.
- postId: Identifier of the related post.
- createdAt: Date the comment was created.

## 4. API

The Umoja Community platform uses RESTful API endpoints. All endpoints use the global `/api` prefix.

| HTTP Method | Endpoint | Description |
|---|---|---|
| POST | /api/users | Register a new user |
| GET | /api/users | Retrieve all users |
| GET | /api/users/:id | Retrieve a specific user |
| POST | /api/communities | Create a community |
| GET | /api/communities | Retrieve all communities |
| GET | /api/communities?search=name | Search communities by name |
| GET | /api/communities/:id | Retrieve a specific community |
| POST | /api/communities/:id/join | Join a community |
| DELETE | /api/communities/:id/leave | Leave a community |
| POST | /api/communities/:id/posts | Create a post |
| GET | /api/communities/:id/posts | Retrieve community posts |
| POST | /api/posts/:id/comments | Create a comment |
| GET | /api/posts/:id/comments | Retrieve comments on a post |

### Architecture and Storage

The application follows a modular architecture using NestJS.

- Controller: Handles incoming HTTP requests and sends responses.
- Service: Contains business logic and manages application data.
- Model/Interface: Defines the structure of application entities.
- Storage: Initially uses an in-memory array inside the CommunitiesService.

The Communities Module initially stores community records in memory. This means all stored records are lost whenever the server restarts.

In a future development phase, MongoDB will replace the in-memory array. The controller will continue communicating with the service, so the controller does not need to change.

### Current Implementation Scope

The first development phase focuses on the Communities Module.

The following endpoints will be implemented:

- GET /api/communities
- GET /api/communities/:id
- POST /api/communities

The remaining endpoints are part of the planned platform architecture and will be implemented in future development phases.