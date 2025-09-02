# Test Fixed Mini App Business Logic

## Overview

This document outlines the business logic for the Test Fixed Mini App, a Base Mini App with Farcaster integration. It defines the core functionality, business rules, and logic that govern the application's behavior.

## User Management

### User Registration

- Users are automatically registered when they first connect with their Farcaster account
- User profiles are created with default values based on their Farcaster profile
- User data is stored in the application's database with their Farcaster ID (FID) as the primary identifier

### User Authentication

- Authentication is handled through the Farcaster Mini App SDK
- Users are authenticated based on their Farcaster identity
- No additional authentication is required
- Session management is handled by the Farcaster app

### User Profiles

- Users can customize their profile within the application
- Editable fields include display name, bio, and avatar URL
- Profile changes are stored in the application's database
- Profile data is synced with Farcaster when possible

## Content Management

### Cast Creation

- Users can create casts (posts) with text content
- Maximum cast length is 320 characters
- Users can mention other users with @username
- Users can include hashtags with #topic
- Cast creation is rate-limited to prevent spam

### Cast Interaction

- Users can like casts
- Users can recast (share) casts
- Users can reply to casts
- Users can view cast details including all replies
- Interactions are tracked and displayed in real-time

### Content Moderation

- Automated content filtering for spam and prohibited content
- User-reported content is flagged for review
- Administrators can remove inappropriate content
- Repeat offenders may be restricted from certain features

## Social Features

### Following/Followers

- Users can follow other users
- Users can view their followers
- Users can view who they are following
- Follow relationships are bidirectional (no approval required)
- Users can unfollow other users at any time

### Notifications

- Users receive notifications for:
  - Likes on their casts
  - Recasts of their content
  - Replies to their casts
  - Mentions in other users' casts
  - New followers
- Notifications are stored and can be viewed in a dedicated section
- Notifications can be marked as read

### Explore

- Trending topics are calculated based on hashtag usage and engagement
- Suggested users are recommended based on:
  - Users followed by people they follow
  - Users with similar interests
  - Popular users in the network
- Featured content is curated based on engagement metrics

## Analytics and Metrics

### User Metrics

- Active users (daily, weekly, monthly)
- User retention rates
- User growth rate
- User engagement levels

### Content Metrics

- Cast creation rate
- Engagement rate (likes, recasts, replies)
- Trending topics
- Popular casts

### Performance Metrics

- API response times
- Error rates
- Page load times
- User-reported issues

## Data Retention and Privacy

### Data Storage

- User profiles are stored indefinitely while the account is active
- Casts are stored indefinitely
- Interaction data (likes, recasts) is stored indefinitely
- Analytics data is aggregated and anonymized after 90 days

### Data Privacy

- User data is only accessible to the user and application administrators
- Public data (casts, profile information) is available to all users
- Private data (email, IP address) is not shared with third parties
- Users can request their data to be deleted

## Integration Rules

### Farcaster Integration

- User identity is verified through Farcaster
- User actions in the application can be reflected in Farcaster when appropriate
- Farcaster protocol rules and rate limits are respected
- Changes to the Farcaster API are monitored and adapted to

### External Services

- Third-party integrations must be approved
- API keys and credentials are securely stored
- Rate limits for external services are respected
- Fallback mechanisms are in place for service outages

## Business Rules

### Rate Limiting

- API requests: 100 per minute per IP address
- Cast creation: 10 per hour per user
- Follow actions: 100 per day per user
- Like actions: 300 per day per user

### Content Restrictions

- No spam or automated content
- No hate speech or harassment
- No illegal content
- No impersonation of other users
- No excessive self-promotion

### Account Restrictions

- Users may be temporarily restricted for violating terms
- Repeated violations may result in permanent restrictions
- Restricted users have limited functionality
- Appeals process is available for restricted users

## Monetization Strategy

### Current Model

- Free to use for all Farcaster users
- No premium features or subscriptions
- No advertisements

### Future Considerations

- Optional premium features
- Creator monetization tools
- Partnership opportunities
- Sponsored content (clearly labeled)

## Compliance

### Legal Compliance

- Terms of Service and Privacy Policy are provided
- GDPR compliance for EU users
- CCPA compliance for California users
- Age restrictions in accordance with Farcaster policies

### Technical Compliance

- Accessibility standards (WCAG 2.1 AA)
- Security best practices
- Data protection measures
- Regular security audits

## Operational Procedures

### Issue Resolution

- User-reported issues are tracked and prioritized
- Critical issues are addressed within 24 hours
- Regular issues are addressed within 7 days
- Issue resolution is communicated to affected users

### Feature Requests

- User feedback is collected and analyzed
- Feature requests are evaluated based on:
  - Alignment with product vision
  - Technical feasibility
  - User demand
  - Resource requirements
- Approved features are added to the development roadmap

### Release Management

- New features are tested in staging environment
- Major releases are announced in advance
- Release notes are published
- Rollback procedures are in place for problematic releases

