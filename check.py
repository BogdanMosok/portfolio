"""Check the generated site with the Python standard library."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit
from xml.etree import ElementTree

root = Path("dist")
links = set()
routes = set()
site = (root / "robots.txt").read_text().split("Sitemap: ")[1].strip().removesuffix("/sitemap.xml")

def local(url):
    path = root / url.lstrip("/")
    if url.endswith("/"):
        path /= "index.html"
    assert path.is_file() and path.stat().st_size, (file, url)
    return path

class Check(HTMLParser):
    def handle_starttag(self, tag, attrs):
        d = dict(attrs)
        if tag == "img":
            assert d.get("alt") and d.get("width") and d.get("height"), file
        if tag == "meta" and d.get("property") == "og:image":
            assert d["content"].startswith(site + "/")
            local(urlsplit(d["content"]).path)
        for key in ["src", "href"]:
            v = d.get(key, "")
            if v.startswith("/"):
                local(v)
            elif v.startswith(site + "/"):
                local(v[len(site):])
            elif v.startswith("https://"):
                assert tag == "a", (file, v)
                links.add(v)
            elif v:
                assert v.startswith(("mailto:", "#main")), (file, v)

for file in root.rglob("*.html"):
    s = file.read_text(encoding="utf-8")
    Check().feed(s)
    assert s.count("<h1>") == 1 and "<title>" in s, file
    if file.name == "404.html":
        assert "noindex" in s
        continue
    route = "/" + file.relative_to(root).as_posix().removesuffix("index.html")
    lang = "pl" if route.startswith("/pl/") else "en"
    assert f'<html lang="{lang}">' in s
    assert f'rel="canonical" href="{site}{route}"' in s
    assert f'property="og:url" content="{site}{route}"' in s
    assert 'name="description"' in s and 'property="og:title"' in s
    assert 'hreflang="pl"' in s and 'hreflang="en"' in s
    routes.add(site + route)

assert len(routes) == 26 and local("/404.html")
assert routes == {el[0].text for el in ElementTree.parse(root / "sitemap.xml").getroot()}
for language in ["EN", "PL"]:
    assert local(f"/CV_{language}_v2.pdf").read_bytes().startswith(b"%PDF-")
print(f"Verified {len(routes)} pages, 404, assets, PDFs, metadata and sitemap")
if __name__ == "__main__":
    print(*sorted(links), sep="\n")
