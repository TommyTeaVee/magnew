# nginx change for co.impilomag.co.za

Today every missing address (contact.html, terms.html, portfolio.html, ...) shows the homepage with
status 200. Visitors land on the homepage without knowing the link was broken, and Google sees copies
of the homepage at many addresses.

## 1. Look at the current config first

```bash
sudo grep -nE "server_name|root |location|try_files|error_page|proxy_pass" /etc/nginx/sites-enabled/co*
```

Two things to note in the output:
- the `try_files` line, probably `try_files $uri $uri/ /index.html;`
- whether there is a `location /api` block. The Subscribe form posts to `/api/subscribe` on this
  site. If there is no such block, the form cannot work today (it gets the homepage back and shows
  "Network error"); tell me and we will wire it to your API.

## 2. The change

In the `location /` block, replace the `try_files` line and add the two lines below it:

```nginx
    location / {
        try_files $uri $uri/ =404;
    }

    error_page 404 /404.html;

    # the old Terms address still in circulation
    location = /terms.html { return 301 /tos.html; }
```

Keep any `location /api` block exactly as it is.

## 3. Test and reload

```bash
sudo nginx -t && sudo systemctl reload nginx
curl -sI https://co.impilomag.co.za/terms.html | head -3        # 301 -> /tos.html
curl -sI https://co.impilomag.co.za/no-such-page.html | head -1 # HTTP/1.1 404
curl -sI https://co.impilomag.co.za/contact.html | head -1      # HTTP/1.1 200 (after deploying this branch)
```
