# Test Fixed Mini App API Documentation

This document provides comprehensive documentation for the Test Fixed Mini App API.

## Base URL

All API endpoints are relative to the base URL of the application:

```
https://test-fixed-mini-app.vistara.dev/api
```

## Authentication

Most API endpoints require authentication via Farcaster. The application uses the Farcaster authentication flow to verify user identity.

## API Endpoints

### User API

#### Get User Profile

```
GET /user?fid={fid}
```

Retrieves a user's profile information.

**Parameters:**

- `fid` (required): The Farcaster ID of the user

**Response:**

```json
{
  "fid": "12345",
  "username": "username",
  "displayName": "Display Name",
  "bio": "User bio",
  "avatarUrl": "https://example.com/avatar.png",
  "followerCount": 100,
  "followingCount": 50,
  "verifications": ["ethereum:0x1234..."],
  "createdAt": "2023-01-01T00:00:00Z",
  "updatedAt": "2023-01-01T00:00:00Z"
}
```

#### Update User Profile

```
POST /user
```

Updates a user's profile information.

**Request Body:**

```json
{
  "fid": "12345",
  "profile": {
    "displayName": "New Display Name",
    "bio": "New bio",
    "avatarUrl": "https://example.com/new-avatar.png"
  }
}
```

**Response:**

```json
{
  "success": true
}
```

### Webhook API

#### Webhook Endpoint

```
POST /webhook
```

Receives webhook events from Farcaster.

**Request Body:**

```json
{
  "event": "user.login",
  "data": {
    "fid": "12345",
    "username": "username"
  }
}
```

**Response:**

```json
{
  "success": true
}
```

#### Webhook Configuration

```
GET /webhook
```

Returns webhook configuration information.

**Response:**

```json
{
  "name": "Test Fixed Mini App Webhook",
  "version": "1.0.0",
  "description": "Webhook endpoint for Test Fixed Mini App",
  "supported_events": ["user.login", "user.logout", "cast.created"]
}
```

### Casts API

#### Get User Feed

```
GET /casts/feed?fid={fid}&limit={limit}&cursor={cursor}
```

Retrieves casts for a user's feed.

**Parameters:**

- `fid` (required): The Farcaster ID of the user
- `limit` (optional): Maximum number of casts to return (default: 20)
- `cursor` (optional): Pagination cursor

**Response:**

```json
{
  "casts": [
    {
      "id": "cast123",
      "text": "This is a cast",
      "author": {
        "fid": "12345",
        "username": "username",
        "displayName": "Display Name",
        "pfp": "https://example.com/avatar.png"
      },
      "timestamp": "2023-01-01T00:00:00Z",
      "reactions": {
        "likes": 10,
        "recasts": 5,
        "replies": 2
      }
    }
  ],
  "nextCursor": "next_page_cursor"
}
```

#### Create Cast

```
POST /casts
```

Creates a new cast.

**Request Body:**

```json
{
  "fid": "12345",
  "text": "This is a new cast",
  "replyTo": "optional_parent_cast_id"
}
```

**Response:**

```json
{
  "success": true,
  "castId": "new_cast_id"
}
```

#### Like Cast

```
POST /casts/{castId}/like
```

Likes a cast.

**Request Body:**

```json
{
  "fid": "12345"
}
```

**Response:**

```json
{
  "success": true
}
```

#### Recast

```
POST /casts/{castId}/recast
```

Recasts a cast.

**Request Body:**

```json
{
  "fid": "12345"
}
```

**Response:**

```json
{
  "success": true
}
```

### Explore API

#### Get Trending Topics

```
GET /explore/trending
```

Retrieves trending topics.

**Response:**

```json
{
  "topics": [
    {
      "id": "topic1",
      "name": "Ethereum",
      "castCount": 1243
    }
  ]
}
```

#### Get Suggested Users

```
GET /explore/suggested-users?fid={fid}
```

Retrieves suggested users to follow.

**Parameters:**

- `fid` (required): The Farcaster ID of the user

**Response:**

```json
{
  "users": [
    {
      "fid": "12345",
      "username": "username",
      "displayName": "Display Name",
      "pfp": "https://example.com/avatar.png",
      "followerCount": 100
    }
  ]
}
```

## Error Handling

All API endpoints return standard error responses in the following format:

```json
{
  "error": "Error message",
  "status": 400
}
```

Common HTTP status codes:

- `200 OK`: Request succeeded
- `400 Bad Request`: Invalid request parameters
- `401 Unauthorized`: Authentication required
- `403 Forbidden`: Insufficient permissions
- `404 Not Found`: Resource not found
- `500 Internal Server Error`: Server error

## Rate Limiting

API requests are rate limited to prevent abuse. The current limits are:

- 100 requests per minute per IP address
- 1000 requests per hour per user

When a rate limit is exceeded, the API will return a `429 Too Many Requests` status code.

## Webhooks

The application supports webhooks for real-time event notifications. To register a webhook, contact the API administrator.

Supported webhook events:

- `user.login`: User logged in
- `user.logout`: User logged out
- `cast.created`: User created a cast
- `cast.liked`: User liked a cast
- `cast.recasted`: User recasted a cast
- `user.followed`: User followed another user

