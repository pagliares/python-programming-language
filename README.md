# Python Programming Language

A complete Python course for self-study, from the first program to a deployed application. The material is in English and is free.

- **Website:** <https://pagliares.github.io/python-programming-language/>
- **Part I, Python Foundations:** Modules 1 to 15, 60 hours
- **Part II, Applied Python:** Modules 16 to 30, 60 hours

Modules 1 and 2 are written. The other modules show their plan.

## Organization

| Folder | Content |
|---|---|
| `book/` | The course book, one file for each section |
| `modules/` | A page for each module, with its slides and notebook |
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
```

A push to `main` runs the checks and publishes the site. A pull request runs the checks and builds the site, without publishing it.
