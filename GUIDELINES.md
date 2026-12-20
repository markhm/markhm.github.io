# Guidelines for the science sites

These are the rules that all sites follow: Stevin Physics, Van 't Hoff Chemistry, Van Leeuwenhoek Biology, Huygens Maths and this overview page. They are here so that the sites don't drift apart. If you change a rule, change it here first, and then in every site.

**On this page:** [The goal](#the-goal) · [Repositories and branches](#repositories-and-branches) · [Folders and packages](#folders-and-packages) · [Starter programs and solutions](#starter-programs-and-solutions) · [Tests](#tests) · [Exercise pages](#exercise-pages) · [Pictures](#pictures) · [Homepages](#homepages) · [Shared code](#shared-code) · [Writing](#writing) · [A new exercise](#a-new-exercise) · [Publishing](#publishing) · [Known differences](#known-differences)

## The goal

Every exercise shows the strength of a typed environment: Java checks what you mean, not only what you calculate. In physics, chemistry and biology, that is done with the units of DJUnits. In maths, students make their own types. A good exercise is a real question, not a sum in disguise, and it is not artificial.

## Repositories and branches

- **One repository for each subject**, under `markhm` on GitHub. Locally they are all in one folder: `science-education`.
- **The main branch is `master`**, everywhere. GitHub Pages builds the site from `master`.
- **The branch `solutions`** is `master` plus the solved exercises and their tests. Nothing else is different. After a change on `master`, merge `master` into `solutions`. Never the other way around.
- **General pages exist once**, in `markhm.github.io/docs`: Getting started, and For teachers. Each subject has only its own short `docs/for_teachers.md`.

## Folders and packages

The structure of Stevin Physics is the example.

| What | Where |
|---|---|
| The library of the subject | `lib/src/main/java/<site>/<subject>/...`, with its tests in `lib/src/test` |
| The starter programs | `exercises/src/main/java/<site>/exercises/level1`, `level2` and `level3` |
| Examples | `exercises/src/main/java/<site>/exercises/examples` |
| The tests for students | `exercises/src/test/java/<site>/exercises/levelN`, in the same package as the exercise |
| Charts and animations | `exercises/src/main/java/<site>/charts` |
| The exercise pages | `exercises/docs/level-N/<number>_<name>/<name>.md`, with its pictures in the same folder |
| General pages of the subject | `docs` |

`<site>` is `stevin`, `vanthoff`, `leeuwenhoek` or `huygens`.

- **A helper of one exercise** (such as `AminoAcid` for Read the DNA) goes into the same level folder.
- **Maths:** students make a type themselves once. After that, it comes from the library. A type goes into `lib` only when a second exercise needs it, because in maths making the type is often the exercise.
- **Levels:** level 1 is from about 13 years old, level 2 from about 15, level 3 from about 17.
- **Numbering starts again at 1 in every level.** Level 2 begins with exercise 1.

## Starter programs and solutions

- **On `master`, only the starter programs.** A solution is never in the download, not even in another package. Students should have to make an effort to look at the answer.
- **On `solutions`, the solution replaces the starter program**, in the same file and package. Its javadoc says: `Solution of the exercise in exercises/docs/level-N/...`.
- **A starter program** begins with a javadoc that says what the exercise is about, and: `The assignment is in exercises/docs/level-N/...`.
  - An empty program has `// Your program starts here` in `main`.
  - A method for the student returns `null` or `0`, with `// TODO`.
- **The teachers page of each subject** links to the solutions and their tests on the `solutions` branch, and to a download of that branch.

## Tests

- **Tests for students** are on `master`, switched off with `@Disabled("Step N: remove this line")`. Students switch them on themselves. On `solutions`, the same tests are switched on.
- **Tests of the solutions** are only on `solutions`: one test file for each exercise, or one `SolutionsTest` for each level.
- **The solution computes every number** that the exercise page gives as an answer. The test checks that number. Don't type an answer on the page that the program doesn't calculate.
- **Never test wording that we can change freely**, such as a title or an introduction. Take the text from the source, and test that it is shown.
- **Before every push**, `mvn -B -o verify` passes on `master` and on `solutions`.

## Exercise pages

The order is always the same:

1. The title, and one bold question.
2. The picture.
3. A short story, then a list with **Level**, the subject, **Java** and **You get**.
4. A section about the science, if needed.
5. `## Step 1: ...` and further. Hints and answers are folded in `<details>`.
6. `## Extra challenges`.
7. `**Next:**` with a link to the next exercise, where there is one.

- **Code lines on a page are at most 72 characters**, so they fit on a phone.
- **State the limits of the model** on the page: what we leave out, and how much difference that makes.
- **Every fact has a source**, with a link. Physics and chemistry list them on their credits page, biology and maths at the bottom of the exercise page (see [Known differences](#known-differences)).
- **After changing a page**, make the `.html` again: `sh exercises/docs/make-html.sh` (in biology and here, `sh make-html.sh`). Pictures are put inside the `.html`, so do this after changing a picture too. Pandoc sometimes changes pages that you didn't touch: undo that.

## Pictures

- **An exercise drawing** is an SVG of 800x420. The title is in the picture: at y=46, 24 pixels, bold. The background is `#f4f7fb`, with corners of 12.
- **A chart** comes from the solution itself, so it shows what the program really calculates.
- **The picture on a homepage** is a `<figure>` with a `viewBox` in the proportion 286:292, and a caption of about four lines.

## Homepages

- **One design for all four homepages**, in `markhm.github.io/shared/homepage.css` and `homepage.js`. It is plain CSS. A homepage keeps only the colors of its own picture.
- **Change the design only in `shared`**, never in one homepage. Look at all four with `python3 preview.py` first.
- **The same sections in the same order**, with Stevin Physics as the example. Leave a section out only if the site has nothing for it.
- **Aligned means the empty space looks the same**, not only that a heading is at the same height. Measure the title, the picture, the caption and the space above the first heading, at the widths of a phone, a tablet and a laptop.
- **Keep a homepage short.** For something new, write one sentence and link to a page, or fold a longer text.
- **The button "← All sciences"** at the top left goes back to this overview page.

## Shared code

- **`SimpleChart` and `SimpleAnimation` are the same in every site**, apart from the package name. They are kept the same by hand. If one site needs something extra, add it to all of them, for example as an overloaded method. Change the copy in Stevin Physics first, and compare the copies without the package line.
- **Special classes stay in one site**: `PlanetaryAnimation` and `Animation3D` are only in Stevin Physics, and `SimpleDrawing` only in Huygens Maths.
- **Java 25 or newer**, Maven, JUnit, DJUnits and JFreeChart. Animations use plain Java2D.

## Writing

- **Plain, simple English**, for a student of 13 who reads English as a second language. Short sentences.
- **American spelling**: liter, color, center, memorize.

## A new exercise

Everything on this list, before it is published:

- [ ] The starter program, and tests for students if it is level 1.
- [ ] The page in `exercises/docs/level-N/<number>_<name>/`, with its drawing and chart, and the `.html`.
- [ ] The solution and its tests on `solutions`. All numbers on the page come from the solution.
- [ ] The **Next:** link of the exercise before it.
- [ ] The list in the README, the card on the homepage, and the number of exercises in the words on that page.
- [ ] The teachers page of the subject: the number, the row in the table, Do it for real, and Questions to discuss.
- [ ] The number of exercises on this overview page, and in `docs/for_teachers.md` here.
- [ ] The sources, with links.

## Publishing

- **Mark approves every push and every merge.** A commit doesn't need approval.
- **Order:** when something is **added** to `shared`, publish this overview page first, and wait until it is live. When something is **removed** from it, publish the sites first.
- **After a push**, check that the GitHub build succeeded, and that the live pages are the same as `master`.

## Known differences

These still differ from the rules above. Fix them when there is a good reason to touch them.

- **Biology has one Maven module and flat pages.** There is no own library yet, so there is no `lib`, and its pages are in `docs/` instead of `exercises/docs/level-N/`. Moving the pages would change their web addresses.
- **Sources:** physics and chemistry have a credits page, biology and maths put the sources at the bottom of each exercise page.
- **Maths has no tests for students on `master`.** The other subjects have them for the first exercises.
- **The old chemistry solutions are still in the git history of `master`.** Since 2026-12-20, they are only on the branch `solutions`.
