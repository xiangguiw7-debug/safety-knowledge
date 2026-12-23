"""Point links to known knowledge cards at their canonical detail pages."""
from pathlib import Path
import re

root = Path(__file__).resolve().parents[1]
data = (root / "assets/js/knowledge-detail-data.js").read_text(encoding="utf8")
order = re.search(r"var KNOWLEDGE_ORDER = (\[.*?\]);", data)
import json
ids = set(json.loads(order.group(1)))
changed = 0
for name in ("learn", "resources", "learning-paths"):
    path = root / "pages" / (name + ".html")
    raw = path.read_bytes()
    pattern = rb'(?<=href=")\./knowledge\.html#([a-z0-9-]+)(?=")'
    def replace(match):
        global changed
        key = match.group(1).decode()
        if key not in ids:
            return match.group(0)
        changed += 1
        return ("./knowledge-detail.html?id=" + key).encode()
    path.write_bytes(re.sub(pattern, replace, raw))
print("Canonical card links:", changed)
