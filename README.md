# Interview Bench

A small Angular 22 app for interviewing interns and junior developers. The front page offers three
interviews: **Angular & TypeScript**, **C#** and **Software development basics** (OOP, clean code,
SOLID, design patterns, testing), with every example in TypeScript and C#.

Every question is one page: a question, a code sample of 10 lines or less, a **Run** button, a hint and
talking points for the interviewer. The code is editable, so you can ask "what if we change this line?"
and try it right away.

- TypeScript samples are **type-checked and run** in the browser. Type errors are listed, and the code
  still runs — a good start for "types do not exist at runtime".
- Angular samples are **compiled and rendered** in the browser, as a real, isolated Angular application.
- C# samples are **compiled and run** in the browser by the real C# compiler (Roslyn on WebAssembly).
  Errors and nullable warnings are listed with their line.
- The last section holds **coding exercises** for when you want to see the candidate write code.

There is no scoring and no result sheet. You decide.

## Run it

```bash
npm install
```

```bash
npm start
```

Open http://localhost:4200. The C# interview needs one more step, once (see below). Use `npm start` for interviews: the development mode shows Angular's
helpful template errors (for example a component missing in `imports`).

| Command                | What it does                                  |
| ---------------------- | --------------------------------------------- |
| `npm start`            | Development server with live reload           |
| `npm test`             | Unit tests (Vitest)                           |
| `npm run build`        | Production build in `dist/interview-bench/`   |
| `npm run build:csharp` | Builds the C# runner into `public/csharp`     |

### The C# runner

To run C# samples, build the runner once. It needs the [.NET 10 SDK](https://dotnet.microsoft.com/download):

```bash
npm run build:csharp
```

The runner works in a Web Worker (`csharp-runner/worker.js`). A program that crashes the .NET
runtime (endless recursion, `Environment.Exit`) or never ends (an endless loop) cannot break or
freeze the page: the worker is replaced and the next run works again. **Reset** stops a running
program, and a program is stopped after 30 seconds.

This publishes the small project in `csharp-runner/` (about 40 MB of .NET runtime and compiler) into
`public/csharp`. The folder is not in git. Without it everything else works, and running a C# sample
shows a message with this command. The browser downloads the runner on the first C# run only.

## How to use it in an interview

When the page opens, a short startup screen loads the TypeScript, Angular and C# compilers and runs a
tiny program with each, so the first **Run** is fast and a broken part shows up before the interview.
It closes by itself when everything works (a few seconds; the first visit downloads about 50 MB). If
a part fails, it says why, with **Try again** and **Continue anyway**.

1. Share the screen and open a question. The candidate reads the code and says what they expect.
2. Press **Run** (or Ctrl + Enter in the editor) and talk about the result.
3. Change the code together: uncomment a line, break something, fix something.
4. **Hint** helps the candidate. **Answer** shows the talking points and follow-up questions.

The questions are in the recommended order: each section starts easy and gets harder.

## Add a question

Questions live in `src/app/questions`, one folder per interview. Sections and files are numbered in
the order of asking:

```
src/app/questions/
  index.ts                       the list of interviews (front page selector)
  angular/
    index.ts                     the list of sections
    01-typescript-basics/
      index.ts                   the list of questions in this section
      01-let-const.ts            one question
      02-type-inference.ts
    ...
    09-practice/                 coding exercises
  csharp/
    01-csharp-basics/
    ...
    06-practice/
  fundamentals/                  software development basics, samples in TypeScript
    01-object-oriented/
    ...
    06-practice/
```

1. Copy a question file in the section, and give it the next number, e.g. `07-my-topic.ts`.
2. Fill in the fields (see `src/app/core/question.ts`). `kind` is `'ts'`, `'angular'` or `'csharp'`.
3. Add it to the `index.ts` of the section: one `import` and one entry in `questions`.

The position in the `questions` array decides the order and the number on screen. To add a section,
create a folder with an `index.ts` and add it to the `index.ts` of the interview. A new interview
(another language or topic) is a new folder next to `angular`, `csharp` and `fundamentals`, added to `src/app/questions/index.ts`.

`npm test` checks every question: unique URL, a hint, an answer, and at most 10 lines of code
(practice exercises may be longer).

### The same example in more languages

A question can carry its example in other languages too. The question page then shows tabs
(for example **TypeScript | C#**), and the chosen language stays selected on the next questions.
All software development basics questions have a TypeScript and a C# version.

```ts
alternatives: [
  {
    kind: 'csharp',
    code: `...`, // required, at most 10 lines like the main code
    question: '...', // optional: only when the text must differ, e.g. method names
    answer: ['...'], // optional, replaces all talking points
    solution: `...`, // practice only; never taken from the other language
  },
],
```

Texts that are not given are taken from the main version, so write them language-neutral where you
can (for example "the commented line" instead of a line number).

### Rules for the code samples

- The code is a template string, so write a backtick as `` \` `` and `${` as `\${`.
- `'ts'` samples: plain TypeScript in strict mode. Use `console.log` to show results.
- `'csharp'` samples: a program with top-level statements; declare types below them. Use
  `Console.WriteLine`. `System`, `System.Linq`, `System.Collections.Generic` and `System.Threading.Tasks`
  are imported. `await` works. Compile errors stop the program, warnings do not. `Console.ReadLine` and
  blocking calls like `Thread.Sleep` or `.Result` do not work in a browser.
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

The workflow is in `.github/workflows/deploy-pages.yml`. It builds the C# runner, runs the tests, builds
and publishes.

## Release

**Actions → Release → Run workflow**, and enter a version such as `1.2.0`.

The workflow (`.github/workflows/release.yml`) runs the tests, makes a production build including the C#
runner, and publishes a GitHub release `v1.2.0` with `interview-bench-1.2.0.zip` attached. The zip is the
complete static site plus the start scripts from `release/`. The version is stamped into `version.json`.

To use a release: unpack the zip and double-click `start.cmd` (Windows) or run `./start.sh`
(macOS, Linux). It serves the folder on http://localhost:4200 and needs only Node.js. Opening
`index.html` directly does not work: browsers do not run the app from a `file://` address.

## How it works

| Folder               | Content                                                                 |
| -------------------- | ----------------------------------------------------------------------- |
| `src/app/questions/` | The questions. This is the only place to touch for new content.         |
| `src/app/core/`      | The `Question` type, the ordered catalog, a tiny syntax highlighter     |
| `src/app/runner/`    | Compiles and runs samples: type check, sandbox console, Angular runtime |
| `csharp-runner/`     | The .NET project that compiles and runs C# samples in the browser       |
| `src/app/pages/`     | The overview page and the question page                                 |
| `src/app/startup/`   | The startup screen that loads and checks every compiler                 |
| `src/app/ui/`        | The code editor (a textarea, no library) and inline code text           |

Dependencies are only Angular, RxJS and the TypeScript compiler that every Angular project already has.
The C# runner uses two NuGet packages: the C# compiler and its reference assemblies.
The compiler (about 9 MB, 1.5 MB compressed) and the Angular JIT runtime are loaded on the first **Run**,
not at start.
