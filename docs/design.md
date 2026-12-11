# Design Document

## User Stories
1. As a member, I can browse all communities so I can find groups to join.
2. As a member, I can search communities by name so I can locate a specific group quickly.
3. As a member, I can view a single community's details by ID so I can decide whether to participate.
4. As a member, I can create a new community so I can start a topic-focused space.
5. As a moderator/admin, I can keep community information accurate and appropriate.
6. As a user, I receive a clear not-found response when requesting a nonexistent community ID.

## Roles
- **Member (Level 1):** Standard user who can list, search, view, and create communities.
- **Admin / Moderator (Level 2):** Elevated user with management and oversight permissions across communities and members.

## Entities
- **Community:** `id`, `name`, `description`, `type`, `createdAt`
- **User:** `id`, `name`, `email`, `role`, `createdAt`
- **Membership:** `id`, `userId`, `communityId`, `role`, `joinedAt`
- **Post:** `id`, `communityId`, `authorId`, `title`, `content`, `createdAt`
- **Comment:** `id`, `postId`, `authorId`, `body`, `createdAt`

## API
| Method | Endpoint | Query / Params | Purpose |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/communities` | `?search=` (optional) | List communities or filter by name |
| `GET` | `/api/communities/:id` | `:id` (required) | Fetch one community or return `404` |
| `POST` | `/api/communities` | JSON body | Create a new community |
