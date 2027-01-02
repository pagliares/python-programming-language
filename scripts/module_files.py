"""Creates the files that the students download, in the folder of the website.

Usage: python3 scripts/module_files.py [site-folder]   (default: the folder of Quarto, or _site)

  modules/module-11/practice.zip       the folder modules/module-11/practice
  modules/module-11/serra-coffee.zip   the files of Serra Coffee, as they are at the end of the chapter

The same two files exist for each module from 11 on that has a folder "practice".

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
        for name, content in sorted(files.items()):
            info = zipfile.ZipInfo(name, DATE)
            info.external_attr = 0o644 << 16
            info.compress_type = zipfile.ZIP_DEFLATED
            archive.writestr(info, content)
    print("Created", target.name, "with", len(files), "files")


def main():
    site = Path(sys.argv[1] if len(sys.argv) > 1 else os.environ.get("QUARTO_PROJECT_OUTPUT_DIR", ROOT / "_site"))
    folders = sorted(ROOT.glob("modules/module-*/practice"))
    if not folders:
        sys.exit("There is no practice folder")
    for folder in folders:
        module = folder.parent.name
        number = int(module.split("-")[1])
        practice = {f"{module}-practice/{f.name}": f.read_bytes() for f in folder.iterdir() if f.is_file()}
        # Only the chapters until this one. A later chapter changes some of the files.
        files = check_code.project_files(until=Path(f"{number + 1}-1-next.qmd"))
        project = {name: code for name, code in files.items() if name.startswith("serra-coffee/")}
        if not practice or "serra-coffee/main.py" not in project:
            sys.exit(f"The files of {module} were not found")
        write(site / "modules" / module / "practice.zip", practice)
        write(site / "modules" / module / "serra-coffee.zip", project)


if __name__ == "__main__":
    main()
