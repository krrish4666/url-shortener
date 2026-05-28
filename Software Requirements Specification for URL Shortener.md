# Software Requirements Specification (SRS)

# URL Shortener Web Application

## 1. Project Overview

### 1.1 Project Title

**Modular URL Shortener Web Application**

### 1.2 Purpose

The purpose of this document is to provide a complete Software Requirements Specification (SRS) for building a scalable, modular, and production-oriented URL Shortener Web Application.

This SRS is specifically designed for:

* Human developers
* AI coding agents
* Collaborative implementation workflows

The document intentionally includes:

* Explicit architectural decisions
* Clear module boundaries
* Database design rationale
* API behavior
* Folder structure recommendations
* Edge case handling
* UI expectations
* Scalability considerations

This minimizes unnecessary implementation assumptions and reduces token/credit usage during AI-assisted development.

# 2. Product Vision

The application allows users to: 1. Paste or type a long URL 2. Generate a shortened URL 3. Copy and share the shortened URL 4. Redirect users from short URL → original URL

The system should:

* Avoid duplicate records for identical URLs
* Follow layered architecture principles
* Promote modularity and maintainability
* Be simple and fast for end users

# 3. Technology Stack

## 3.1 Frontend

| Technology | Purpose |
| --- | --- |
| HTML5 | Structure |
| CSS3 | Styling |
| JavaScript | Client-side logic |
| Next.js | Frontend framework + API routes |
| React | UI rendering |

## 3.2 Backend

Recommended: | Technology | Purpose | |—|—| | Next.js API Routes | Lightweight backend | | Node.js Runtime | Server execution |

Alternative:

* Express.js backend can be separated later if scaling increases.

## 3.3 Database

Recommended Database: # PostgreSQL

Reason:

* Reliable relational database
* Strong indexing support
* Excellent uniqueness constraints
* Better scalability than SQLite
* Suitable for production deployment

Development alternative:

* SQLite for local testing only

## 3.4 ORM

Recommended: # Prisma ORM

Reason:

* Type-safe
* Clean schema management
* Easy integration with Next.js
* Excellent developer experience
* Fast iteration

# 4. Functional Requirements

## 4.1 URL Shortening

### Description

The user enters a valid long URL and receives a shortened URL.

### Input

Example:

https://www.example.com/very/long/path

### Output

https://short.ly/aB12X

### Functional Flow

1. User submits URL
2. Backend validates URL
3. System checks whether URL already exists
4. If duplicate exists:
   * Return existing short code
5. Else:
   * Generate new short code
   * Store in database
6. Return shortened URL

## 4.2 URL Redirection

### Description

When a user visits a short URL, they should automatically redirect to the original URL.

### Example

short.ly/aB12X

Redirects to:

https://www.example.com/very/long/path

### Functional Flow

1. Extract short code
2. Query database
3. If found:
   * Redirect (HTTP 301 or 302)
4. Else:
   * Return 404 page

## 4.3 Duplicate URL Handling

### Requirement

The system must avoid generating multiple short URLs for the same original URL.

### Expected Behavior

If:

https://google.com

already exists,

then the same short code should be returned.

### Why This Matters

* Reduces database duplication
* Improves consistency
* Saves storage
* Improves cache efficiency

## 4.4 Copy URL Functionality

### Requirement

The frontend must provide:

* One-click copy button
* Visual feedback after copying

### Example

Button changes:

Copy → Copied!

# 5. Non-Functional Requirements

## 5.1 Performance

* URL generation should complete under 500ms
* Redirection should be near-instant
* Database lookup must use indexing

## 5.2 Scalability

Architecture should support:

* Future analytics
* Click tracking
* User accounts
* Rate limiting
* QR code generation

## 5.3 Maintainability

The project must:

* Use modular folder structure
* Separate UI/business/database logic
* Avoid tightly coupled code

## 5.4 Security

The system should:

* Validate URLs
* Prevent malicious input
* Avoid SQL injection
* Sanitize requests

## 5.5 Reliability

The application should:

* Handle invalid URLs gracefully
* Avoid duplicate short codes
* Prevent broken redirects

# 6. Recommended Architecture

# Layered Architecture

Client/UI Layer
 ↓
API Layer
 ↓
Service Layer
 ↓
Repository/Data Access Layer
 ↓
Database

# 7. Architectural Design Decisions

## 7.1 Why Layered Architecture?

### Benefits

* Separation of concerns
* Easier debugging
* Easier testing
* Better scalability
* Cleaner AI-assisted implementation

## 7.2 Responsibility Breakdown

| Layer | Responsibility |
| --- | --- |
| UI Layer | Input/output rendering |
| API Layer | Request handling |
| Service Layer | Business logic |
| Repository Layer | Database interaction |
| Database | Persistent storage |

# 8. Proposed Folder Structure

/url-shortener
│
├── /app
│ ├── /api
│ │ ├── /shorten
│ │ │ └── route.js
│ │ └── /[code]
│ │ └── route.js
│ │
│ ├── page.js
│ └── layout.js
│
├── /components
│ ├── UrlForm.jsx
│ ├── ShortUrlCard.jsx
│ └── CopyButton.jsx
│
├── /services
│ └── urlService.js
│
├── /repositories
│ └── urlRepository.js
│
├── /utils
│ ├── generateShortCode.js
│ ├── validateUrl.js
│ └── constants.js
│
├── /prisma
│ └── schema.prisma
│
├── /styles
│ └── globals.css
│
├── package.json
└── README.md

# 9. Database Design

# Table: urls

| Field | Type | Constraints | Purpose |
| --- | --- | --- | --- |
| id | UUID | Primary Key | Unique identifier |
| original\_url | TEXT | UNIQUE, NOT NULL | Long URL |
| short\_code | VARCHAR(10) | UNIQUE, NOT NULL | Generated code |
| created\_at | TIMESTAMP | DEFAULT NOW() | Creation timestamp |

# 10. Database Constraints

## UNIQUE(original\_url)

Prevents duplicate URLs.

## UNIQUE(short\_code)

Prevents collisions.

# 11. Short Code Generation Strategy

## Recommended Length

5–7 characters

## Allowed Characters

A-Z
a-z
0-9

## Recommended Algorithm

### Option 1 (Preferred)

Random Base62 generation.

Example:

aZ91x

## Collision Handling

If generated code already exists:

* Regenerate
* Retry until unique

# 12. API Design

# POST /api/shorten

## Request

{
 "url": "https://example.com"
}

## Success Response

{
 "shortUrl": "https://short.ly/aB12X"
}

## Error Response

{
 "error": "Invalid URL"
}

# GET /:shortCode

## Behavior

Redirects user to original URL.

## Failure Response

404 page.

# 13. UI/UX Requirements

## Layout

Single-page minimal UI.

## UI Components

### Header

Application title/logo.

### URL Input

Large input field.

### Shorten Button

Triggers API request.

### Result Card

Displays shortened URL.

### Copy Button

Copies URL to clipboard.

# 14. Frontend Behavior

## Loading State

Button should display:

Generating...

## Success State

Display generated short URL.

## Error State

Display friendly validation messages.

# 15. Validation Rules

## Frontend Validation

* Empty input not allowed
* URL format checking

## Backend Validation

Mandatory even if frontend validation exists.

Reason: Frontend validation can be bypassed.

# 16. Error Handling

## Invalid URL

Return:

Please enter a valid URL

## Database Failure

Return:

Something went wrong

## Missing Short Code

Return 404 page.

# 17. Future Scalability Features

The architecture should allow easy addition of:

| Feature | Future Scope |
| --- | --- |
| Authentication | User-specific links |
| Analytics | Click tracking |
| Rate Limiting | Abuse prevention |
| Expiration | Temporary links |
| QR Codes | Shareability |
| Custom Aliases | User-defined codes |
| Redis Cache | Faster redirects |

# 18. Recommended Implementation Sequence

## Phase 1

Project setup:

* Next.js
* Prisma
* PostgreSQL

## Phase 2

Database schema creation.

## Phase 3

Utility functions:

* URL validation
* Short code generator

## Phase 4

Repository layer.

## Phase 5

Service layer.

## Phase 6

API routes.

## Phase 7

Frontend UI.

## Phase 8

Testing and edge cases.

# 19. Edge Cases

| Scenario | Expected Behavior |
| --- | --- |
| Duplicate URL | Return existing short URL |
| Invalid URL | Validation error |
| Database collision | Regenerate code |
| Empty input | Reject request |
| Unknown short code | 404 |

# 20. Suggested Coding Principles

## Must Follow

* Single Responsibility Principle
* DRY (Don’t Repeat Yourself)
* Modular design
* Reusable utilities

## Avoid

* Business logic inside components
* Direct DB calls from UI
* Monolithic files
* Hardcoded URLs

# 21. Deployment Recommendation

## Recommended Platforms

| Component | Platform |
| --- | --- |
| Frontend + API | Vercel |
| Database | Neon PostgreSQL / Supabase |

# 22. Testing Recommendations

## Unit Tests

Test:

* URL validation
* Code generation
* Duplicate handling

## Integration Tests

Test:

* API responses
* Database operations
* Redirect behavior

# 23. Final Engineering Notes

This project intentionally favors:

* Clean architecture
* Simplicity
* Extensibility
* AI-agent-friendly modularity

The implementation should prioritize: 1. Readability 2. Maintainability 3. Predictable folder organization 4. Separation of concerns

The AI coding agent should:

* Keep each layer independent
* Avoid unnecessary abstraction initially
* Build reusable utility modules
* Maintain consistent naming conventions
* Use environment variables for configurable values

# 24. Suggested Environment Variables

DATABASE\_URL=
BASE\_URL=

Example:

BASE\_URL=http://localhost:3000

# 25. Conclusion

The URL Shortener Web Application is a modular, scalable, and production-ready system designed using layered architecture principles.

The design intentionally minimizes ambiguity for implementation agents by:

* Explicitly defining responsibilities
* Providing architectural boundaries
* Defining database constraints
* Describing API contracts
* Specifying frontend expectations

This ensures faster development with fewer implementation assumptions and reduced iterative clarification overhead.