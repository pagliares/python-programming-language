# The Python Programming Language

A complete Python course for self-study, from the first program to a deployed application. The material is in English and is free.

- **Website:** <https://pagliares.github.io/python-programming-language/>
- **Part I, Python Foundations:** Modules 1 to 18, 60 hours
- **Part II, Applied Python:** Modules 19 to 36, 60 hours

Modules 1 to 13 are written. The other modules show their plan.

## Organization

| Folder | Content |
|---|---|
| `book/` | The course book, one file for each section |
| `modules/` | A page for each module, with its slides and its notebook or practice folder |
| `exercises/` | Problems, guided exercises and quizzes, with solutions |
| `project/` | The course project |
| `simulators/` | Interactive simulators used in the book |
| `scripts/` | Checks and PDF generation |
| `resources/` | Styles, fonts and images |

## Working on the site

Install [Quarto](https://quarto.org/docs/get-started/) and Python 3.13 or later.

```bash
quarto preview                          # opens the site and updates it while you write
python scripts/check_code.py            # runs the programs of the course and compares their outputs
python scripts/build_traces.py --check  # confirms that the simulator data is up to date
python scripts/check_git_sim.py         # compares the simulator of Git with Git itself (needs Node.js)
```

A push to `main` runs the checks and publishes the site. A pull request runs the checks and builds the site, without publishing it.
