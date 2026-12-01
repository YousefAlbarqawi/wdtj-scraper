# WDTJ Scraper

A small web app and JSON API for pulling public data from Amazon, Reddit, Twitter and YouTube without writing a scraper for each one. Every source has a page with a form for trying it out and a matching `GET /api/...` route that returns raw JSON.

Built in 2022.

## Stack

- Node.js and Express
- EJS templates with plain CSS and JS
- ScraperAPI for Amazon and any other page, the YouTube Data API v3, the Reddit JSON endpoints and `twitter.js`
- `request-promise` for the outgoing calls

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

## Running locally

```bash
npm install
# .env needs API_KEY (ScraperAPI) and YOUTUBE_API_KEY
node index.js
```

## What i would change today

- Encode user input with `encodeURIComponent` before putting it in the upstream URL. Right now an id like `abc&api_key=...` can add or override query parameters.
- Validate that the free URL scraper only accepts `http` and `https` URLs.
- Replace `request`, which has been deprecated since 2020, with `fetch`.
- Cache responses for a few minutes so repeated lookups don't spend API credits.
