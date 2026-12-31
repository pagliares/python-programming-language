"""Runs the stories of simulators/git.js in a real repository, and compares the versions.

Usage: python3 scripts/check_git_sim.py     (needs git and Node.js)
"""
import json
import os
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
FILE = "pricing.py"
EXPORT = f"""
const g = require({json.dumps(str(ROOT / "simulators" / "git.js"))});
console.log(JSON.stringify(Object.entries(g.STORIES).map(([key, [, steps]]) => [key, steps, g.statesOf(key), g.TEXTS])));
"""


def git(folder, *args):
    env = {**os.environ, "GIT_CONFIG_GLOBAL": os.devnull, "GIT_CONFIG_COUNT": "0"}
    options = ["-c", "user.name=Ana", "-c", "user.email=ana@example.com"]
    return subprocess.run(["git", *options, *args], cwd=folder, env=env, capture_output=True, text=True).stdout


def versions(folder, remote):
    """Returns the version of the file in each place."""
    return {"folder": int((folder / FILE).read_text()), "staging": int(git(folder, "show", f":{FILE}")),
            "history": int(git(folder, "show", f"HEAD:{FILE}")), "github": int(git(remote, "show", f"main:{FILE}"))}


def main():
    done = subprocess.run(["node", "-e", EXPORT], capture_output=True, text=True, check=True)
    problems = 0
    for key, steps, states, texts in json.loads(done.stdout):
        with tempfile.TemporaryDirectory() as home:
            folder, remote = Path(home) / "project", Path(home) / "remote.git"
            folder.mkdir()
            git(home, "init", "-q", "--bare", "-b", "main", str(remote))
            git(folder, "init", "-q", "-b", "main")
            (folder / FILE).write_text("1")
            git(folder, "add", FILE)
            git(folder, "commit", "-m", "Begin")
            git(folder, "remote", "add", "origin", str(remote))
            git(folder, "push", "-u", "origin", "main")
            newest = 1
            for step, state in zip(steps, states[1:], strict=True):
                if step == "edit":
                    newest += 1
                    (folder / FILE).write_text(str(newest))
                else:
                    command = texts[step].split('"')
                    git(folder, *command[0].split()[1:], *command[1:2])
                expected = {place: state[place] for place in ("folder", "staging", "history", "github")}
                if versions(folder, remote) != expected:
                    problems += 1
                    print(f"{key}, after {step}: Git has {versions(folder, remote)}, and the simulator {expected}")
        print(f"{key}: {len(steps)} steps")
    sys.exit(bool(problems))


if __name__ == "__main__":
    main()
