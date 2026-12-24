# Sources: which route worked, and when

All tries are from 24 December 2026, from a home connection in one country. Routes and prices change. Try again before you change a rule.

| File | Claim | How it was tried |
|---|---|---|
| open-links | X: `api.fxtwitter.com` gives the whole post, article and numbers | 6 posts, 2 of them articles; the text was compared with the page in a browser |
| open-links | X replies: `twitter/replies` against `conversation_id:` | See the table below |
| open-links | X embed service cuts at 280 characters | One long post |
| open-links | LinkedIn: 18 comments and 7 answers of 25 | One post; the same calls with a shortened address gave 400 and 404 |
| open-links | Reddit refuses JSON, feed and old pages from a home address | Four addresses, 403 or 404. The feed worked from a server |
| open-links | XenForo: all 81 posts of 5 pages | One XDA thread. A normal request got 403. The short form of the reader left out most posts, the full page had all |
| open-links | Login page with status 200 | X, LinkedIn, Reddit and Medium through a reader |
| find-sources | Prices | The price in the catalog of the provider, and the credits that were charged |
| find-sources | Sizes of result pages | One search each |
| find-sources | "Top" on X without a date | A search for what is new gave posts from April and May |
| find-sources | YouTube time is computed | 20 comments of one video had the same minute and second as the call |
| weigh-comments | Comments that repeat the post | About half of the first 20 comments of one video, and 7 of 17 on one LinkedIn post. A reader's judgment, not a measurement |

## Replies on X

| Age of the post | Replies shown | `twitter/replies` | `conversation_id:` |
|---|---|---|---|
| 8 hours | 20 to 31, it grew | 18 | 20 on the first page, more after it |
| 1 day | 20 | 8 | 7 |
| 4 days | 16 | 5 | 6 |
| 9 days | 25 | 24 | 4 |
| 18 days | 14 | 4 | 0 |
| 25 days | 11 | 10 | 2 |

The limit of five days in the script comes from this table. It is a rough line from six posts.

## Not tested

Instagram, Threads, TikTok, Facebook, forums on other software than XenForo, private groups, posts behind a login.
