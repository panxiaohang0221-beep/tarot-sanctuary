# Card image sources and offline caching

The app uses the historical Rider–Waite–Smith tarot deck (artwork by Pamela Colman Smith, designed by Arthur Edward Waite, published in 1909). The card scans are requested from Wikimedia Commons using its Special:FilePath endpoint. The original artwork is public domain in jurisdictions where the relevant copyright term has expired. Individual scans and file pages should be checked for their specific status and source notes.

The service worker stores each requested card under the site's own `cards/` URL in the browser Cache Storage. Use **“下载全部牌图 · 离线使用”** while online to cache all 78 cards. The app shell is cached automatically after the first successful visit. After the full card pack has been cached, the site can reopen offline in the same browser on the same device, subject to browser storage retention.

Artist: Pamela Colman Smith (1878–1951). Designer: Arthur Edward Waite. Original publication: Rider & Company, 1909. Source: Wikimedia Commons, Rider–Waite–Smith tarot deck file collection.
