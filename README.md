# Angular interview

A small Angular 22 app for interviewing interns and junior developers about **TypeScript and Angular**.

Every question is one page: a question, a code sample of 10 lines or less, a **Run** button, a hint and
talking points for the interviewer. The code is editable, so you can ask "what if we change this line?"
and try it right away.

- TypeScript samples are **type-checked and run** in the browser. Type errors are listed, and the code
  still runs — a good start for "types do not exist at runtime".
- Angular samples are **compiled and rendered** in the browser, as a real, isolated Angular application.
- The last section holds **coding exercises** for when you want to see the candidate write code.

There is no scoring and no result sheet. You decide.

## Run it

```bash
npm install
```

```bash
npm start
```

Open http://localhost:4200. Use `npm start` for interviews: the development mode shows Angular's
helpful template errors (for example a component missing in `imports`).

| Command         | What it does                                  |
| --------------- | --------------------------------------------- |
| `npm start`     | Development server with live reload           |
| `npm test`      | Unit tests (Vitest)                           |
| `npm run build` | Production build in `dist/angular-interview/` |

## How to use it in an interview

1. Share the screen and open a question. The candidate reads the code and says what they expect.
2. Press **Run** (or Ctrl + Enter in the editor) and talk about the result.
3. Change the code together: uncomment a line, break something, fix something.
4. **Hint** helps the candidate. **Answer** shows the talking points and follow-up questions.

The questions are in the recommended order. Questions marked `junior` are harder: skip them for interns.

## Add a question

Questions live in `src/app/questions`. Folders and files are numbered in the order of asking:

```
src/app/questions/
  index.ts                     the list of sections
  01-typescript-basics/
    index.ts                   the list of questions in this section
    01-let-const.ts            one question
    02-type-inference.ts
  ...
  09-practice/                 coding exercises
```

1. Copy a question file in the section, and give it the next number, e.g. `07-my-topic.ts`.
2. Fill in the fields (see `src/app/core/question.ts`). `kind` is `'ts'` or `'angular'`.
3. Add it to the `index.ts` of the section: one `import` and one entry in `questions`.

The position in the `questions` array decides the order and the number on screen. To add a section,
create a folder with an `index.ts` and add it to `src/app/questions/index.ts`.

`npm test` checks every question: unique URL, a hint, an answer, and at most 10 lines of code
(practice exercises may be longer).

### Rules for the code samples

- The code is a template string, so write a backtick as `` \` `` and `${` as `\${`.
- `'ts'` samples: plain TypeScript in strict mode. Use `console.log` to show results.
- `'angular'` samples:
  - The root component must be a class named `App`. Without it, only the console is shown.
  - No `import` lines are needed: the APIs of `@angular/core`, `@angular/common`, `@angular/common/http`,
    `@angular/forms`, `@angular/forms/signals`, `@angular/router`, `@angular/core/rxjs-interop` and `rxjs`
    are available by name. (Writing the imports works too.)
  - A constant named `routes` gives the sample its own router.
  - `data/users.json` can be loaded with `HttpClient` (the file is in `public/data`).
  - Limits: types are not checked, only syntax. `input()`, `output()` and `model()` work; signal
    queries such as `viewChild()` do not.

## Deploy to GitHub Pages

The app uses hash URLs (`#/q/...`) and a relative base path, so the build works in any folder.

1. In the repository: **Settings → Pages → Source: GitHub Actions**.
2. **Actions → Deploy to GitHub Pages → Run workflow**.

The workflow is in `.github/workflows/deploy-pages.yml`. It runs the tests, builds and publishes.

## How it works

| Folder               | Content                                                                 |
| -------------------- | ----------------------------------------------------------------------- |
| `src/app/questions/` | The questions. This is the only place to touch for new content.         |
| `src/app/core/`      | The `Question` type, the ordered catalog, a tiny syntax highlighter     |
| `src/app/runner/`    | Compiles and runs samples: type check, sandbox console, Angular runtime |
| `src/app/pages/`     | The overview page and the question page                                 |
| `src/app/ui/`        | The code editor (a textarea, no library) and inline code text           |

Dependencies are only Angular, RxJS and the TypeScript compiler that every Angular project already has.
The compiler (about 9 MB, 1.5 MB compressed) and the Angular JIT runtime are loaded on the first **Run**,
not at start.
