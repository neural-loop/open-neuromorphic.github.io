# scripts/migrate_software_hierarchy.py
import argparse
import json
import re
import shutil
import sys
from pathlib import Path

try:
    import tomllib
except ImportError:
    tomllib = None

ROOT = Path(".")
CONTENT = ROOT / "content"
SW_DIR = CONTENT / "neuromorphic-computing" / "software"
HW_DIR = CONTENT / "neuromorphic-computing" / "hardware"
SW_CATS_JSON = ROOT / "data" / "taxonomies" / "software-categories.json"
SUPPORTERS_TOML = ROOT / "data" / "supporters.toml"
REDIRECTS_TOML = ROOT / "data" / "redirects.toml"
HOMEPAGE_TOML = ROOT / "data" / "homepage.toml"
MENUS_TOML = ROOT / "config" / "_default" / "menus.en.toml"
SIDEBARS_TOML = ROOT / "data" / "nav_sidebars.toml"

DEFAULT_SOFTWARE_CATEGORIES = {
    "snn-framework": {
        "title": "SNN Frameworks",
        "landing_path": "snn-frameworks",
        "order": 1,
        "page_intro": "Explore essential Spiking Neural Network (SNN) frameworks tailored for the advancement of neuromorphic software development. This guide helps researchers and developers navigate and choose frameworks that align with their objectives in neuromorphic computing.",
        "meta_description": "Compare open-source Spiking Neural Network (SNN) frameworks for neuromorphic computing, including hardware support and NIR compatibility.",
        "icon": "fas fa-brain",
    },
    "compiler": {
        "title": "Compilers",
        "landing_path": "compilers",
        "order": 6,
        "page_intro": "Explore open-source compilers and toolchains that translate trained spiking or conventional neural networks into code or configurations for simulators and neuromorphic targets.",
        "meta_description": "Open-source compilers and toolchains that translate trained neural networks into deployable spiking networks for simulators and neuromorphic targets.",
        "icon": "fas fa-code",
    },
    "data-tool": {
        "title": "Data Tools",
        "landing_path": "data-tools",
        "order": 2,
        "page_intro": "Explore a comprehensive collection of essential data tools designed for the development of neuromorphic software, for managing and transforming neuromorphic (event-based) datasets.",
        "meta_description": "Discover data tools and libraries for reading, converting, and processing event-based and neuromorphic datasets.",
        "icon": "fas fa-database",
    },
    "benchmark": {
        "title": "Benchmarks",
        "landing_path": "benchmarks",
        "order": 5,
        "page_intro": "Explore open-source benchmarks and evaluation harnesses for neuromorphic computing, which define tasks and metrics for comparing the accuracy and efficiency of neuromorphic algorithms and systems.",
        "meta_description": "Open-source benchmarks and evaluation harnesses for comparing neuromorphic algorithms and systems on shared tasks and metrics.",
        "icon": "fas fa-bullseye",
    },
    "simulator": {
        "title": "Simulators",
        "landing_path": "simulators",
        "order": 3,
        "page_intro": "Explore standalone simulation engines optimized for running spiking neural networks over extended periods. These frameworks focus on the dynamics, size, and structure of neural systems, often prioritizing execution speed and biological realism over gradient-based training.",
        "meta_description": "Discover open-source SNN simulators for neuromorphic computing, including high-speed and biologically detailed simulation engines.",
        "icon": "fas fa-server",
    },
    "fpga-implementation": {
        "title": "FPGA Implementations",
        "landing_path": "fpga-implementations",
        "order": 4,
        "page_intro": "Explore open-source FPGA implementations of spiking neural networks and neuromorphic processors, together with the tooling used to build, load, and run them.",
        "meta_description": "Open-source FPGA implementations of spiking neural networks and neuromorphic processors, with the tooling used to build, load, and run them.",
        "icon": "fas fa-microchip",
    },
}


def load_software_categories() -> dict:
    if SW_CATS_JSON.is_file():
        return json.loads(SW_CATS_JSON.read_text(encoding="utf-8"))
    return DEFAULT_SOFTWARE_CATEGORIES


def split_front_matter(text: str):
    bom = "\ufeff" if text.startswith("\ufeff") else ""
    clean = text[len(bom) :]
    newline = "\r\n" if "\r\n" in clean else "\n"
    for kind, delim in (("yaml", "---"), ("toml", "+++")):
        prefix = delim + newline
        if clean.startswith(prefix):
            end_marker = newline + delim + newline
            idx = clean.find(end_marker, len(prefix))
            if idx != -1:
                fm_raw = clean[len(prefix) : idx]
                body = clean[idx + len(end_marker) :]
                return kind, fm_raw.splitlines(), body, newline, delim, bom
            end_eof = newline + delim
            if clean.endswith(end_eof):
                fm_raw = clean[len(prefix) : -len(end_eof)]
                return kind, fm_raw.splitlines(), "", newline, delim, bom
    return None, None, clean, newline, None, bom


def split_value_and_comment(raw: str):
    in_single = False
    in_double = False
    escape = False
    for i, ch in enumerate(raw):
        if escape:
            escape = False
            continue
        if ch == "\\" and in_double:
            escape = True
            continue
        if ch == "'" and not in_double:
            in_single = not in_single
        elif ch == '"' and not in_single:
            in_double = not in_double
        elif ch == "#" and not in_single and not in_double:
            if i == 0 or raw[i - 1].isspace():
                return raw[:i].strip(), raw[i:].rstrip()
    return raw.strip(), ""


def unquote(val: str) -> str:
    val = val.strip()
    if len(val) >= 2 and ((val[0] == '"' and val[-1] == '"') or (val[0] == "'" and val[-1] == "'")):
        return val[1:-1]
    return val


def quote_str(val: str) -> str:
    escaped = str(val).replace("\\", "\\\\").replace('"', '\\"')
    return f'"{escaped}"'


def split_inline_items(inner: str) -> list[str]:
    items = []
    buf = []
    in_single = False
    in_double = False
    escape = False
    for ch in inner:
        if escape:
            buf.append(ch)
            escape = False
            continue
        if ch == "\\" and in_double:
            buf.append(ch)
            escape = True
            continue
        if ch == "'" and not in_double:
            in_single = not in_single
            buf.append(ch)
        elif ch == '"' and not in_single:
            in_double = not in_double
            buf.append(ch)
        elif ch == "," and not in_single and not in_double:
            item = "".join(buf).strip()
            if item:
                items.append(unquote(item))
            buf = []
        else:
            buf.append(ch)
    tail = "".join(buf).strip()
    if tail:
        items.append(unquote(tail))
    return items


def parse_yaml_field(lines: list[str], key: str):
    i = 0
    while i < len(lines):
        m = re.match(rf"^{re.escape(key)}\s*:(.*)$", lines[i])
        if m:
            val_part, _ = split_value_and_comment(m.group(1))
            if val_part.startswith("[") and val_part.endswith("]"):
                return split_inline_items(val_part[1:-1])
            if val_part:
                return unquote(val_part)
            items = []
            j = i + 1
            while j < len(lines):
                nxt = lines[j]
                if not nxt.strip() or nxt.lstrip().startswith("#"):
                    j += 1
                    continue
                if re.match(r"^[A-Za-z0-9_-]+\s*:", nxt):
                    break
                m_item = re.match(r"^\s*-\s+(.+)$", nxt)
                if m_item:
                    item_val, _ = split_value_and_comment(m_item.group(1))
                    items.append(unquote(item_val))
                    j += 1
                    continue
                break
            return items
        i += 1
    return None


def parse_toml_data(lines: list[str]) -> dict:
    raw = "\n".join(lines)
    if tomllib is not None:
        try:
            return tomllib.loads(raw)
        except Exception:
            pass
    data = {}
    for line in lines:
        m = re.match(r"^([A-Za-z0-9_-]+)\s*=\s*(.+)$", line.strip())
        if m:
            k = m.group(1)
            val_part, _ = split_value_and_comment(m.group(2))
            if val_part.startswith("[") and val_part.endswith("]"):
                data[k] = split_inline_items(val_part[1:-1])
            else:
                data[k] = unquote(val_part)
    return data


def remove_yaml_key(lines: list[str], key: str) -> tuple[list[str], bool]:
    out = []
    removed = False
    i = 0
    while i < len(lines):
        if re.match(rf"^{re.escape(key)}\s*:", lines[i]):
            removed = True
            i += 1
            while i < len(lines):
                nxt = lines[i]
                if re.match(r"^[A-Za-z0-9_-]+\s*:", nxt):
                    break
                if nxt.startswith((" ", "\t")) or nxt.lstrip().startswith("-"):
                    i += 1
                    continue
                break
            continue
        out.append(lines[i])
        i += 1
    return out, removed


def set_yaml_scalar(lines: list[str], key: str, value_str: str) -> list[str]:
    out, _ = remove_yaml_key(lines, key)
    out.append(f"{key}: {value_str}")
    return out


def set_yaml_list(lines: list[str], key: str, items: list[str]) -> list[str]:
    out, _ = remove_yaml_key(lines, key)
    if items:
        out.append(f"{key}:")
        for item in items:
            out.append(f"  - {quote_str(item)}")
    return out


def remove_toml_key(lines: list[str], key: str) -> tuple[list[str], bool]:
    out = []
    removed = False
    i = 0
    while i < len(lines):
        m = re.match(rf"^{re.escape(key)}\s*=\s*(.*)$", lines[i])
        if m:
            removed = True
            rest = m.group(1)
            balance = rest.count("[") - rest.count("]")
            i += 1
            while i < len(lines) and balance > 0:
                balance += lines[i].count("[") - lines[i].count("]")
                i += 1
            continue
        out.append(lines[i])
        i += 1
    return out, removed


def set_toml_scalar(lines: list[str], key: str, value_str: str) -> list[str]:
    out, _ = remove_toml_key(lines, key)
    insert_at = len(out)
    for idx, line in enumerate(out):
        if line.strip().startswith("["):
            insert_at = idx
            break
    out.insert(insert_at, f"{key} = {value_str}")
    return out


def set_toml_list(lines: list[str], key: str, items: list[str]) -> list[str]:
    out, _ = remove_toml_key(lines, key)
    if items:
        formatted = ", ".join(quote_str(item) for item in items)
        insert_at = len(out)
        for idx, line in enumerate(out):
            if line.strip().startswith("["):
                insert_at = idx
                break
        out.insert(insert_at, f"{key} = [{formatted}]")
    return out


def normalize_url_path(raw_url: str) -> str:
    clean = raw_url.strip()
    if not clean.startswith("/"):
        clean = "/" + clean
    if not clean.endswith("/"):
        clean = clean + "/"
    return clean


def render_doc(bom: str, delim: str, newline: str, lines: list[str], body: str) -> str:
    fm = newline.join(lines)
    return f"{bom}{delim}{newline}{fm}{newline}{delim}{newline}{body}"


def rewrite_links_in_text(text: str, moved_slug_to_cat: dict[str, str]) -> tuple[str, int]:
    if not moved_slug_to_cat:
        return text, 0
    slug_pattern = "|".join(re.escape(s) for s in sorted(moved_slug_to_cat, key=len, reverse=True))
    pattern = re.compile(
        rf"(?<![A-Za-z0-9_/-])/neuromorphic-computing/software/({slug_pattern})(/?)(?=[)#?\"'\s]|$)"
    )
    count = 0

    def repl(match: re.Match) -> str:
        nonlocal count
        slug = match.group(1)
        trailing = match.group(2)
        cat_slug = moved_slug_to_cat[slug]
        count += 1
        return f"/neuromorphic-computing/software/{cat_slug}/{slug}{trailing}"

    return pattern.sub(repl, text), count


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Migrate software bundles into home-category folders and remove legacy taxonomy pins (dry-run by default)."
    )
    parser.add_argument("--apply", action="store_true", help="Write all changes and move directories on disk.")
    args = parser.parse_args()

    categories_raw = load_software_categories()
    by_landing_path = {}
    for cat_key, meta in categories_raw.items():
        lp = meta.get("landing_path")
        if lp:
            by_landing_path[lp] = {"key": cat_key, **meta}

    errors = []
    warnings = []
    file_writes = []
    dir_moves = []
    moved_slug_to_cat = {}
    slug_to_cat = {}
    seen_slugs = {}

    if not SW_DIR.is_dir():
        print(f"ERROR: Missing directory {SW_DIR}", file=sys.stderr)
        return 1

    # 1. Inspect category landing _index.md pages
    for landing_path, meta in sorted(by_landing_path.items(), key=lambda kv: kv[1].get("order", 999)):
        cat_dir = SW_DIR / landing_path
        idx_path = cat_dir / "_index.md"
        if not idx_path.is_file():
            errors.append(f"Missing category landing page: {idx_path.relative_to(ROOT)}")
            continue

        text = idx_path.read_text(encoding="utf-8")
        kind, lines, body, newline, delim, bom = split_front_matter(text)
        if not kind or lines is None:
            errors.append(f"Missing front matter: {idx_path.relative_to(ROOT)}")
            continue

        orig_lines = list(lines)
        orig_body = body
        if kind == "yaml":
            lines, _ = remove_yaml_key(lines, "category_id")
            if parse_yaml_field(lines, "weight") in (None, ""):
                lines = set_yaml_scalar(lines, "weight", str(int(meta.get("order", 99))))
            if meta.get("icon") and not parse_yaml_field(lines, "icon"):
                lines = set_yaml_scalar(lines, "icon", quote_str(meta["icon"]))
            if meta.get("meta_description") and not parse_yaml_field(lines, "description"):
                lines = set_yaml_scalar(lines, "description", quote_str(meta["meta_description"]))
        else:
            parsed = parse_toml_data(lines)
            lines, _ = remove_toml_key(lines, "category_id")
            if "weight" not in parsed:
                lines = set_toml_scalar(lines, "weight", str(int(meta.get("order", 99))))
            if meta.get("icon") and not parsed.get("icon"):
                lines = set_toml_scalar(lines, "icon", quote_str(meta["icon"]))
            if meta.get("meta_description") and not parsed.get("description"):
                lines = set_toml_scalar(lines, "description", quote_str(meta["meta_description"]))

        if not body.strip() and meta.get("page_intro"):
            body = meta["page_intro"].strip() + newline

        if lines != orig_lines or body != orig_body:
            file_writes.append((idx_path, render_doc(bom, delim, newline, lines, body), "update category _index.md"))

    # 2. Discover flat and already-nested software leaf bundles
    candidates = []
    for entry in sorted(SW_DIR.iterdir()):
        if not entry.is_dir():
            continue
        if (entry / "_index.md").is_file() and entry.name in by_landing_path:
            for sub in sorted(entry.iterdir()):
                if sub.is_dir() and (sub / "index.md").is_file():
                    candidates.append((sub, entry.name))
                elif sub.is_dir():
                    warnings.append(f"Unexpected directory without index.md: {sub.relative_to(ROOT)}")
        elif (entry / "index.md").is_file():
            candidates.append((entry, None))
        else:
            warnings.append(f"Unexpected directory in software/: {entry.relative_to(ROOT)}")

    for bundle_dir, current_cat_folder in candidates:
        slug = bundle_dir.name
        idx_path = bundle_dir / "index.md"
        if slug in by_landing_path:
            errors.append(f"Tool slug {slug!r} collides with category slug ({idx_path.relative_to(ROOT)})")
            continue
        if slug in seen_slugs:
            errors.append(f"Duplicate software slug {slug!r}: {seen_slugs[slug]} and {idx_path.relative_to(ROOT)}")
            continue
        seen_slugs[slug] = idx_path.relative_to(ROOT)

        text = idx_path.read_text(encoding="utf-8")
        kind, lines, body, newline, delim, bom = split_front_matter(text)
        if not kind or lines is None:
            errors.append(f"Missing front matter: {idx_path.relative_to(ROOT)}")
            continue

        orig_lines = list(lines)
        if kind == "yaml":
            raw_cat = parse_yaml_field(lines, "category")
            raw_url = parse_yaml_field(lines, "url")
            existing_aliases = parse_yaml_field(lines, "aliases")
        else:
            parsed = parse_toml_data(lines)
            raw_cat = parsed.get("category")
            raw_url = parsed.get("url")
            existing_aliases = parsed.get("aliases")

        if current_cat_folder:
            landing_path = current_cat_folder
        else:
            if not isinstance(raw_cat, str) or raw_cat not in categories_raw:
                errors.append(f"{idx_path.relative_to(ROOT)}: invalid/missing category {raw_cat!r}")
                continue
            landing_path = categories_raw[raw_cat]["landing_path"]

        slug_to_cat[slug] = landing_path
        new_url = f"/neuromorphic-computing/software/{landing_path}/{slug}/"
        if isinstance(raw_url, str) and raw_url.strip():
            old_url = normalize_url_path(raw_url)
        elif current_cat_folder:
            old_url = f"/neuromorphic-computing/software/{current_cat_folder}/{slug}/"
        else:
            old_url = f"/neuromorphic-computing/software/{slug}/"

        if old_url != new_url:
            moved_slug_to_cat[slug] = landing_path

        aliases_list = []
        if isinstance(existing_aliases, list):
            aliases_list = [str(a) for a in existing_aliases if str(a).strip()]
        elif isinstance(existing_aliases, str) and existing_aliases.strip():
            aliases_list = [existing_aliases.strip()]

        if old_url != new_url and old_url not in aliases_list:
            aliases_list.append(old_url)

        if kind == "yaml":
            lines, _ = remove_yaml_key(lines, "category")
            lines, _ = remove_yaml_key(lines, "url")
            if aliases_list:
                lines = set_yaml_list(lines, "aliases", aliases_list)
        else:
            lines, _ = remove_toml_key(lines, "category")
            lines, _ = remove_toml_key(lines, "url")
            if aliases_list:
                lines = set_toml_list(lines, "aliases", aliases_list)

        if lines != orig_lines:
            file_writes.append((idx_path, render_doc(bom, delim, newline, lines, body), "update software index.md"))

        dest_dir = SW_DIR / landing_path / slug
        if bundle_dir != dest_dir:
            if dest_dir.exists():
                errors.append(f"Destination already exists: {dest_dir.relative_to(ROOT)}")
                continue
            dir_moves.append((bundle_dir, dest_dir))

    # 3. Clean up hardware placeholder category
    if HW_DIR.is_dir():
        for entry in sorted(HW_DIR.iterdir()):
            if not entry.is_dir():
                continue
            idx_path = entry / "index.md"
            if not idx_path.is_file():
                continue
            text = idx_path.read_text(encoding="utf-8")
            kind, lines, body, newline, delim, bom = split_front_matter(text)
            if not kind or lines is None:
                continue
            orig_lines = list(lines)
            if kind == "yaml":
                hw_cat = parse_yaml_field(lines, "category")
                hw_url = parse_yaml_field(lines, "url")
                if hw_cat == "uncategorized":
                    lines, _ = remove_yaml_key(lines, "category")
                elif hw_cat:
                    warnings.append(f"{idx_path.relative_to(ROOT)} has non-default category={hw_cat!r}; kept")
            else:
                parsed = parse_toml_data(lines)
                hw_cat = parsed.get("category")
                hw_url = parsed.get("url")
                if hw_cat == "uncategorized":
                    lines, _ = remove_toml_key(lines, "category")
                elif hw_cat:
                    warnings.append(f"{idx_path.relative_to(ROOT)} has non-default category={hw_cat!r}; kept")
            if hw_url:
                warnings.append(f"{idx_path.relative_to(ROOT)} defines custom url={hw_url!r}; please review manually")
            if lines != orig_lines:
                file_writes.append((idx_path, render_doc(bom, delim, newline, lines, body), "strip hardware category"))

    # 4. Update data/supporters.toml page_path values
    if SUPPORTERS_TOML.is_file():
        sup_text = SUPPORTERS_TOML.read_text(encoding="utf-8")

        def sup_repl(m: re.Match) -> str:
            quote = m.group(1)
            raw_path = m.group(2)
            trimmed = raw_path.strip("/")
            parts = trimmed.split("/")
            if len(parts) == 3 and parts[0] == "neuromorphic-computing" and parts[1] == "software":
                slug = parts[2]
                if slug in slug_to_cat:
                    suffix = "/" if raw_path.endswith("/") else ""
                    leading = "/" if raw_path.startswith("/") else ""
                    new_path = f"{leading}neuromorphic-computing/software/{slug_to_cat[slug]}/{slug}{suffix}"
                    return f"page_path = {quote}{new_path}{quote}"
            return m.group(0)

        new_sup_text = re.sub(r'page_path\s*=\s*(["\'])([^"\']+)\1', sup_repl, sup_text)
        if new_sup_text != sup_text:
            file_writes.append((SUPPORTERS_TOML, new_sup_text, "update supporters page_path"))

    # 5. Update internal links in markdown bodies and key data/config TOML files
    for toml_path in (REDIRECTS_TOML, HOMEPAGE_TOML, MENUS_TOML, SIDEBARS_TOML):
        if toml_path.is_file():
            orig = toml_path.read_text(encoding="utf-8")
            updated, n = rewrite_links_in_text(orig, moved_slug_to_cat)
            if n > 0:
                file_writes.append((toml_path, updated, f"rewrite {n} software link(s)"))

    for md_path in sorted(CONTENT.rglob("*.md")):
        orig = md_path.read_text(encoding="utf-8")
        kind, lines, body, newline, delim, bom = split_front_matter(orig)
        if not kind or lines is None:
            new_body, n = rewrite_links_in_text(orig, moved_slug_to_cat)
            if n > 0:
                file_writes.append((md_path, new_body, f"rewrite {n} markdown link(s)"))
        else:
            new_body, n = rewrite_links_in_text(body, moved_slug_to_cat)
            if n > 0:
                file_writes.append((md_path, render_doc(bom, delim, newline, lines, new_body), f"rewrite {n} markdown link(s)"))

    if errors:
        print("ERRORS (aborting before any writes):", file=sys.stderr)
        for err in errors:
            print(f"  - {err}", file=sys.stderr)
        return 1

    mode = "APPLIED" if args.apply else "DRY-RUN"
    print(f"[{mode}] File updates: {len(file_writes)}, Directory moves: {len(dir_moves)}, Warnings: {len(warnings)}")
    for w in warnings:
        print(f"  WARN: {w}")
    for path, _, reason in file_writes:
        print(f"  WRITE ({reason}): {path.relative_to(ROOT)}")
    for src, dst in dir_moves:
        print(f"  MOVE: {src.relative_to(ROOT)} -> {dst.relative_to(ROOT)}")

    if not args.apply:
        print("\nDry run only. Re-run with --apply to write changes.")
        return 0

    for path, content, _ in file_writes:
        path.write_text(content, encoding="utf-8")
    for src, dst in dir_moves:
        dst.parent.mkdir(parents=True, exist_ok=True)
        shutil.move(str(src), str(dst))

    print("\nMigration applied cleanly.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
