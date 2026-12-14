# full-stack-software-engineering
# Community Core - Design

## User Stories

- As a resident, I want to join my estate's community, so that I can connect with neighbors, share local updates, and participate in community activities.
- As a community organizer or moderator, I want to create and manage a community space (such as an estate, school, or cooperative), so that members have an organized place to coordinate.
- As a member, I want to search and view community details, so that I can find relevant groups and understand their purpose.

## Roles

| Level | Role | Can do |
| :--- | :--- | :--- |
| 1 | Resident / Member | Browse and search communities, view community details, join communities, and update their own profile. |
| 2 | Organizer / Moderator | Create communities, manage member requests, post announcements, and moderate community content. |
| 3 | Administrator | Manage all communities and users, assign roles, and enforce platform-wide rules. |

## Entities

### User

- `id` (string / UUID)
- `email`, `passwordHash`, `displayName`, `role`, `profile { bio, location, skills[] }`
- `createdAt`

### Community

- `id` (string / UUID)
- `name` (string)
- `description` (string)
- `type` (`"estate" | "school" | "cooperative" | "other"`)
- `createdAt` (`Date`)

## API

| Method | URL | Purpose | Who can call it |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/communities` | List all communities or filter them with `?search=...` | Authenticated users / public members |
| `GET` | `/api/communities/:id` | Retrieve a single community by ID (returns `404` if not found) | Authenticated users / public members |
| `POST` | `/api/communities` | Create a new community (`201 Created`) | Organizers / authenticated users |
