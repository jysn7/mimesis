# API Reference Documentation

## Overview

This document describes all API endpoints, request/response formats, and error handling conventions for the Mimesis platform.

## Endpoints

### Projects Endpoints

#### GET /api/projects

Retrieve a list of all projects with optional filtering.

**Request Parameters:**
- `category` (optional, string) - Filter by category
- `difficulty` (optional, string) - Filter by difficulty level
- `technologies` (optional, string array) - Filter by technology
- `search` (optional, string) - Search query
- `page` (optional, number) - Pagination page number
- `limit` (optional, number) - Results per page (default: 9)

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "projects": [
      {
        "id": "string",
        "title": "string",
        "description": "string",
        "category": "string",
        "difficulty": "string",
        "technologies": ["string"],
        "features": ["string"],
        "learningOutcomes": ["string"],
        "timeEstimate": "string",
        "createdAt": "ISO8601 timestamp",
        "updatedAt": "ISO8601 timestamp"
      }
    ],
    "total": "number",
    "page": "number",
    "totalPages": "number"
  },
  "error": null
}
```

**Response (400 Bad Request):**
```json
{
  "success": false,
  "data": null,
  "error": "Invalid query parameters"
}
```

---

#### GET /api/projects/:id

Retrieve a single project by ID.

**Path Parameters:**
- `id` (required, string) - Project identifier

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": "string",
    "title": "string",
    "description": "string",
    "category": "string",
    "difficulty": "string",
    "technologies": ["string"],
    "features": ["string"],
    "learningOutcomes": ["string"],
    "timeEstimate": "string",
    "createdAt": "ISO8601 timestamp",
    "updatedAt": "ISO8601 timestamp"
  },
  "error": null
}
```

**Response (404 Not Found):**
```json
{
  "success": false,
  "data": null,
  "error": "Project not found"
}
```

---

### Ideas Endpoints

#### POST /api/ideas

Submit a new project idea for review.

**Request Body:**
```json
{
  "title": "string (required, 1-500 characters)",
  "description": "string (required, 10-5000 characters)",
  "category": "string (required, valid category)",
  "difficulty": "string (required, Beginner|Intermediate|Advanced)",
  "technologies": ["string"] (required, minimum 1 item),
  "features": ["string"] (required, minimum 1 item),
  "learningOutcomes": ["string"] (required, minimum 1 item),
  "timeEstimate": "string (optional, 1-100 characters)"
}
```

**Request Headers:**
```
Content-Type: application/json
```

**Response (201 Created):**
```json
{
  "success": true,
  "data": {
    "id": "string",
    "message": "Project idea submitted successfully"
  },
  "error": null
}
```

**Response (400 Bad Request):**
```json
{
  "success": false,
  "data": null,
  "error": "Invalid or missing required fields"
}
```

**Response (422 Unprocessable Entity):**
```json
{
  "success": false,
  "data": null,
  "error": "Validation failed: title must be at least 1 character"
}
```

---

#### GET /api/ideas

Retrieve all submitted ideas (admin endpoint).

**Query Parameters:**
- `status` (optional, string) - Filter by status (pending, approved, rejected)
- `page` (optional, number) - Pagination page
- `limit` (optional, number) - Results per page

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "ideas": [
      {
        "id": "string",
        "title": "string",
        "description": "string",
        "category": "string",
        "difficulty": "string",
        "technologies": ["string"],
        "features": ["string"],
        "learningOutcomes": ["string"],
        "timeEstimate": "string",
        "status": "pending|approved|rejected",
        "submittedAt": "ISO8601 timestamp",
        "reviewedAt": "ISO8601 timestamp or null"
      }
    ],
    "total": "number",
    "page": "number",
    "totalPages": "number"
  },
  "error": null
}
```

---

#### PUT /api/ideas/:id

Update an idea's status (admin only).

**Path Parameters:**
- `id` (required, string) - Idea identifier

**Request Body:**
```json
{
  "status": "string (approved|rejected)",
  "reviewNotes": "string (optional)"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": "string",
    "message": "Idea status updated"
  },
  "error": null
}
```

**Response (404 Not Found):**
```json
{
  "success": false,
  "data": null,
  "error": "Idea not found"
}
```

---

## Error Handling

### HTTP Status Codes

| Code | Meaning |
|------|---------|
| 200 | Request successful |
| 201 | Resource created successfully |
| 400 | Bad request (invalid parameters) |
| 404 | Resource not found |
| 422 | Unprocessable entity (validation failed) |
| 500 | Internal server error |

### Error Response Format

All errors follow this standard format:

```json
{
  "success": false,
  "data": null,
  "error": "Human-readable error message"
}
```

### Common Error Messages

| Error | Status | Cause |
|-------|--------|-------|
| Invalid query parameters | 400 | Malformed query string or invalid parameter values |
| Missing required fields | 400 | Request body missing required properties |
| Invalid or missing required fields | 400 | Request validation failed |
| Project not found | 404 | Project ID does not exist |
| Idea not found | 404 | Idea ID does not exist |
| Validation failed | 422 | Field-specific validation error |
| Internal server error | 500 | Unexpected server-side error |

---

## Request/Response Examples

### Example 1: Submit Project Idea

**Request:**
```bash
curl -X POST http://localhost:3000/api/ideas \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Real-Time Chat Application",
    "description": "Build a scalable chat application with WebSocket support",
    "category": "WEBDEV",
    "difficulty": "Intermediate",
    "technologies": ["Next.js", "Socket.io", "PostgreSQL"],
    "features": ["Real-time messaging", "User authentication", "Group chat"],
    "learningOutcomes": ["WebSocket implementation", "Scalability patterns"],
    "timeEstimate": "2-3 weeks"
  }'
```

**Response (201):**
```json
{
  "success": true,
  "data": {
    "id": "idea_abc123def456",
    "message": "Project idea submitted successfully"
  },
  "error": null
}
```

---

### Example 2: Fetch Filtered Projects

**Request:**
```bash
curl "http://localhost:3000/api/projects?category=WEBDEV&difficulty=Intermediate&technologies=React&page=1&limit=9"
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "projects": [
      {
        "id": "proj_001",
        "title": "E-commerce Platform",
        "description": "Build a full-stack e-commerce solution",
        "category": "WEBDEV",
        "difficulty": "Intermediate",
        "technologies": ["React", "Node.js", "MongoDB"],
        "features": ["Product catalog", "Shopping cart", "Payment integration"],
        "learningOutcomes": ["Full-stack development", "State management"],
        "timeEstimate": "4-6 weeks",
        "createdAt": "2024-01-15T10:30:00Z",
        "updatedAt": "2024-01-15T10:30:00Z"
      }
    ],
    "total": 12,
    "page": 1,
    "totalPages": 2
  },
  "error": null
}
```

---

### Example 3: Error Response

**Request:**
```bash
curl -X POST http://localhost:3000/api/ideas \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Incomplete submission"
  }'
```

**Response (422):**
```json
{
  "success": false,
  "data": null,
  "error": "Validation failed: description is required"
}
```

---

## Rate Limiting

API endpoints are rate-limited to prevent abuse:

| Endpoint | Limit | Window |
|----------|-------|--------|
| GET /api/projects | 100 requests | 1 minute |
| GET /api/ideas | 50 requests | 1 minute |
| POST /api/ideas | 10 requests | 1 hour |

Rate limit headers are included in responses:
```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 99
X-RateLimit-Reset: 1704067800
```

---

## Authentication (Future)

Authentication will be implemented using JWT tokens. Endpoints requiring authentication will include:

**Request Headers:**
```
Authorization: Bearer <jwt_token>
```

Protected endpoints will return 401 Unauthorized if token is invalid or missing.

---

## Pagination

List endpoints support pagination through query parameters:

**Query Parameters:**
- `page` (number, default: 1) - Page number (1-indexed)
- `limit` (number, default: 10) - Items per page (max: 100)

**Response Headers:**
```
X-Total-Count: 150
X-Page-Count: 15
X-Current-Page: 1
```

---

## Versioning

Current API version: 1.0.0

Future API versions will be accessible at:
- `/api/v1/...` (current)
- `/api/v2/...` (future)

---

## Webhooks (Future Enhancement)

Webhooks will allow external services to subscribe to events:

**Supported Events:**
- `project.created`
- `project.updated`
- `idea.submitted`
- `idea.approved`
- `idea.rejected`

Webhook configuration will be available in user dashboard.

---

## Data Types

### Category
Valid category values:
- NETWORKING
- WEBDEV
- MICROCONTROLLER
- DATASCIENCE
- MOBILE
- AIML
- SECURITY
- ALL (for filtering only)

### Difficulty
Valid difficulty values:
- Beginner
- Intermediate
- Advanced

### Technology
String representing a technology (examples):
- React
- Next.js
- TypeScript
- Python
- PostgreSQL
- WebSocket
- Docker
- Kubernetes

---

## Filtering Syntax

### Multiple Values

For parameters that accept multiple values:

**Query String:**
```
?technologies=React&technologies=Node.js&technologies=PostgreSQL
```

**JSON Array (in POST body):**
```json
{
  "technologies": ["React", "Node.js", "PostgreSQL"]
}
```

### Case Sensitivity

- Categories: Case-insensitive
- Technology names: Case-sensitive
- Search queries: Case-insensitive

---

## Response Caching

GET endpoints are cached to improve performance:

| Endpoint | TTL | Cache Key |
|----------|-----|-----------|
| GET /api/projects | 5 minutes | category:difficulty:technologies:search |
| GET /api/projects/:id | 1 hour | project_id |

Caching headers:
```
Cache-Control: public, max-age=300
ETag: "abc123def456"
Last-Modified: Sun, 15 Jan 2024 10:30:00 GMT
```

---

## Future Enhancements

Planned API additions:

- GraphQL endpoint for complex queries
- WebSocket support for real-time updates
- Batch operations for bulk project submission
- Analytics endpoints for usage insights
- Export functionality (CSV, JSON, PDF)
- Advanced search with full-text indexing
- User profiles and authentication
- Comments and ratings system
- Project collaborators and team features

---

## Support

For API questions or issues:

1. Check this documentation
2. Review example requests in docs/COMPONENTS.md
3. Open an issue on GitHub
4. Submit questions through the application form

---

**Last Updated:** December 2024
**API Version:** 1.0.0
**Status:** Stable with planned enhancements
