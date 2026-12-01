# WDTJ Scraper

A small web app and JSON API for pulling public data from Amazon, Reddit, Twitter and YouTube without writing a scraper for each one. Every source has a page with a form for trying it out and a matching `GET /api/...` route that returns raw JSON.

Built in 2022.

## Stack

- Node.js and Express
- EJS templates with plain CSS and JS
- ScraperAPI for Amazon and any other page, the YouTube Data API v3, the Reddit JSON endpoints and the X (Twitter) API v2
- Node's built in `fetch` for every outgoing call, with a 30 second timeout

## What it can fetch

| Source | Data |
|---|---|
| Amazon | product details, product reviews, store pages |
| Reddit | a subreddit, a post, a post by URL, a user |
| Twitter | a user, a tweet |
| YouTube | a channel, its playlists and activity, a video, a video's comments |
| Any URL | the page through ScraperAPI, as HTML or parsed JSON |

## How it's organized

`index.js` sets up Express and EJS and mounts one router per source from `routes/`. Each router has three kinds of route: a `GET` that renders the form, a `POST .../response` that the form calls, and a `GET /api/...` for using it as an API. The API routes take the ScraperAPI key as a query parameter, so people can use their own quota. All errors go through `ExpressError` and one error page.

Every outgoing call goes through `utils/http.js`. Query strings are built with `URLSearchParams` and path pieces go through `encodeURIComponent`, so user input can never add or override a parameter like the API key. URLs that users paste in are parsed and checked first: the free scraper only accepts `http` and `https`, and the Reddit post route only accepts reddit.com links.

## Running locally

```bash
npm install
# .env needs API_KEY (ScraperAPI), YOUTUBE_API_KEY and TWITTER_BEARER_KEY
node index.js
```

Needs Node 18 or newer for the built in `fetch`.

## What i would change today

- Cache responses for a few minutes so repeated lookups don't spend API credits.
- Return JSON errors from the `/api` routes instead of the HTML error page.
- Add tests for the routes with a mocked `fetch`.
