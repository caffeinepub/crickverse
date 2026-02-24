# Specification

## Summary
**Goal:** Fix the live score display and scorecard sections in the CrickVerse app so they correctly fetch, render, and refresh match data.

**Planned changes:**
- Fix the `LiveMatchScores` component to correctly fetch live score data from the backend and display runs, wickets, overs, CRR, and RRR values.
- Ensure the polling/refresh mechanism is active and updates scores every 15–30 seconds without a full page reload.
- Display mock data score cards as a fallback when the backend returns no active matches.
- Ensure the 'LIVE' pulse badge is visible on active match cards.
- Fix the scorecard section within each live match card to display current batsmen (name, runs, balls, strike rate) and current bowler (name, overs, runs conceded, wickets, economy).
- Use backend `MatchScore` data for the scorecard, falling back to mock data when the backend returns empty.
- Ensure the scorecard section is visually contained within the card and renders correctly in both light and dark themes.

**User-visible outcome:** The home page shows live match score cards with full score details and scorecard breakdowns, refreshing automatically, with mock data shown when no live matches are available.
