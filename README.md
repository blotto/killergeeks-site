# killergeeks.com

Minimal Dark Tech Lab landing page for **https://www.killergeeks.com**, deployed automatically via GitHub Pages.

## Adding a New Project Tile

Append a new entry to [`projects.json`](./projects.json) and push to `main`:

```json
{
  "id": "my-next-project",
  "index": "02",
  "name": "My Next Project",
  "subdomain": "next.killergeeks.com",
  "url": "https://next.killergeeks.com",
  "status": "live",
  "description": "One-sentence summary of what the project does.",
  "tags": ["Tag 1", "Tag 2"],
  "icon": "terminal"
}
```

- Built-in inline SVG icons: `"cistercian"`, `"terminal"`, `"grid"` (or set `"image": "./assets/preview.svg"` for a custom image).
- The responsive tile grid and header project counter update automatically.

## Custom Domain DNS (GoDaddy)

To serve `www.killergeeks.com` via GitHub Pages:

| Type | Name | Value |
| --- | --- | --- |
| `CNAME` | `www` | `blotto.github.io` |

Optional apex redirect (`killergeeks.com` → `www.killergeeks.com`): configure domain forwarding in GoDaddy or add GitHub Pages' four `A` records (`185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`).
