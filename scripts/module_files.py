"""Creates the files that the students download, in the folder of the website.

Usage: python3 scripts/module_files.py [site-folder]   (default: the folder of Quarto, or _site)

  modules/module-09/practice.zip       the folder modules/module-09/practice
  modules/module-09/serra-coffee.zip   the files of Serra Coffee, exactly as they are in the book

Quarto runs this script after it renders the website (see post-render in _quarto.yml).
"""
import os
import sys
import zipfile
from pathlib import Path

import check_code

ROOT = Path(__file__).resolve().parent.parent
DATE = (2027, 1, 1, 0, 0, 0)  # the same files always give the same zip


def write(target, files):
    target.parent.mkdir(parents=True, exist_ok=True)
    with zipfile.ZipFile(target, "w", zipfile.ZIP_DEFLATED) as archive:
        for name, text in sorted(files.items()):
            info = zipfile.ZipInfo(name, DATE)
            info.external_attr = 0o644 << 16
            info.compress_type = zipfile.ZIP_DEFLATED
            archive.writestr(info, text)
    print("Created", target.name, "with", len(files), "files")


def main():
    site = Path(sys.argv[1] if len(sys.argv) > 1 else os.environ.get("QUARTO_PROJECT_OUTPUT_DIR", ROOT / "_site"))
    module = ROOT / "modules" / "module-09" / "practice"
    practice = {f"module-09-practice/{f.name}": f.read_text(encoding="utf-8") for f in module.iterdir() if f.is_file()}
    project = {name: code for name, code in check_code.project_files().items() if name.startswith("serra-coffee/")}
    if not practice or "serra-coffee/main.py" not in project:
        sys.exit("The files of Module 9 were not found")
    write(site / "modules" / "module-09" / "practice.zip", practice)
    write(site / "modules" / "module-09" / "serra-coffee.zip", project)


if __name__ == "__main__":
    main()
