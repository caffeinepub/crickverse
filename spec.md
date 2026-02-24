# Specification

## Summary
**Goal:** Build CrickVerse, a modern cricket web app with live match scores, schedules, player profiles, rankings, news, highlights, fantasy team builder, and in-app notifications — all powered by simulated/mock data on a Motoko backend.

**Planned changes:**
- Bottom navigation bar with five tabs: Home, Matches, Fantasy, News, Profile
- Home dashboard showing live match summaries, top news snippets, and rankings preview with stadium hero image header
- Live Match Scores screen with simulated polling: runs/wickets/overs, current & required run rate, batting/bowling figures
- Match Schedule screen with Upcoming/Live/Past tabs and format filters (T20, ODI, Test); each card shows teams, venue, date, format badge
- Player Profile pages with batting/bowling stats, ICC ranking, role, nationality, and avatar placeholder
- Team Rankings screen with Teams and Players tabs, sub-tabs by format/discipline, showing rank, name, rating, points
- Match Highlights section with scrollable thumbnail cards (mock data), grouped by match, with a detail/video placeholder view
- Fantasy Team Builder: select up to 11 players, assign captain/vice-captain, role-balance validation, fantasy points display, persisted team
- Cricket News feed with article cards (headline, thumbnail, source, timestamp), trending badge, full article detail view, pull-to-refresh
- In-app notification bell with unread badge, notifications inbox (match start, wicket, milestone events), and toast banners
- Profile screen: user avatar, display name, fantasy team summary, notification preferences, dark/light mode toggle
- Dark/light mode support defaulting to system preference, persisted via settings
- Loading skeleton screens for all data-fetching views; subtle fade/slide card animations; smooth tab transitions
- Cricket-themed design system: dark green (#1B5E20) and deep navy (#0D1B2A) palette, card-based layouts, consistent typography
- Motoko single-actor backend storing user profiles, fantasy teams, notifications, and mock match/player/news data

**User-visible outcome:** Users can explore live (simulated) cricket scores, schedules, player stats, ICC rankings, news, and highlights; build and track a fantasy XI; receive in-app match event notifications; and switch between dark and light mode — all within a cricket-themed, animated web interface.
