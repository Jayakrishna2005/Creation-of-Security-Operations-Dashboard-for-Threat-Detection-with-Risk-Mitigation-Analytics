# clean_sentinel_app.py
with open("sentinelApp.js", "r", encoding="utf-8") as f:
    text = f.read()

# Filter out lines that belong to python scripts
cleaned_lines = []
skip = False
for line in text.splitlines():
    s = line.strip()
    if s.startswith("'''") or s.startswith('"""') or s.startswith("with open(") or s.startswith("print(") or s.startswith("code = r'''") or s.startswith("part") and "= r'''" in s:
        continue
    if s.endswith(".write(part") or s.endswith(".write(code)"):
        continue
    if s.startswith("import ") or s.startswith("from "):
        continue
    cleaned_lines.append(line)

cleaned_text = "\n".join(cleaned_lines)
with open("sentinelApp.js", "w", encoding="utf-8") as f:
    f.write(cleaned_text)

print("sentinelApp.js cleaned! Total lines:", len(cleaned_lines))
