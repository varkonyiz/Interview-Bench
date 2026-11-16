import type * as TS from 'typescript';

export interface Diagnostic {
  line: number;
  message: string;
}

export interface Compiled {
  js: string;
  diagnostics: Diagnostic[];
}

/** Reads a TypeScript `lib.*.d.ts` file. The browser fetches it, tests read it from disk. */
export type LibReader = (fileName: string) => Promise<string>;

const FILE = '/main.ts';
const LIBS = ['lib.es2023.d.ts', 'lib.dom.d.ts'];
const libs = new Map<string, Promise<TS.SourceFile>>();
const libFiles = new Map<string, TS.SourceFile>();

function loadLib(ts: typeof TS, name: string, read: LibReader): Promise<unknown> {
  let lib = libs.get(name);
  if (!lib) {
    lib = read(name).then((text) => {
      const file = ts.createSourceFile(`/lib/${name}`, text, ts.ScriptTarget.ES2022);
      libFiles.set(file.fileName, file);
      return file;
    });
    libs.set(name, lib);
  }
  // Libs reference each other: /// <reference lib="es2015.promise" />
  return lib.then((file) =>
    Promise.all(
      [...file.text.matchAll(/^\/\/\/ <reference lib="([^"]+)"/gm)].map((m) =>
        loadLib(ts, `lib.${m[1]}.d.ts`, read),
      ),
    ),
  );
}

function toDiagnostic(ts: typeof TS, d: TS.Diagnostic): Diagnostic {
  const line =
    d.file && d.start !== undefined ? d.file.getLineAndCharacterOfPosition(d.start).line + 1 : 0;
  return { line, message: ts.flattenDiagnosticMessageText(d.messageText, '\n') };
}

/** Type-checks plain TypeScript (strict mode) and returns the JavaScript, even when there are type errors. */
export async function compileTypeScript(
  ts: typeof TS,
  code: string,
  read: LibReader,
): Promise<Compiled> {
  await Promise.all(LIBS.map((lib) => loadLib(ts, lib, read)));
  let main: TS.SourceFile | undefined;
  let js = '';
  const host: TS.CompilerHost = {
    // The compiler passes options that make our file a module with its own scope.
    getSourceFile: (name, options) =>
      name === FILE
        ? (main ??= ts.createSourceFile(FILE, code, options, true))
        : libFiles.get(name),
    fileExists: (name) => name === FILE || libFiles.has(name),
    readFile: (name) => (name === FILE ? code : libFiles.get(name)?.text),
    writeFile: (_, text) => (js = text),
    getDefaultLibFileName: () => '/lib/lib.d.ts',
    getDefaultLibLocation: () => '/lib',
    getCurrentDirectory: () => '/',
    getCanonicalFileName: (name) => name,
    useCaseSensitiveFileNames: () => true,
    getNewLine: () => '\n',
  };
  const program = ts.createProgram({
    rootNames: [FILE],
    options: {
      target: ts.ScriptTarget.ES2022,
      module: ts.ModuleKind.ESNext,
      // A module has its own scope, so names like `name` do not clash with browser globals.
      moduleDetection: ts.ModuleDetectionKind.Force,
      lib: LIBS,
      strict: true,
      types: [],
    },
    host,
  });
  const diagnostics = ts
    .getPreEmitDiagnostics(program)
    .filter((d) => !d.file || d.file === main)
    .map((d) => toDiagnostic(ts, d));
  program.emit();
  return { js: js.replace(/^export \{\};?$/m, ''), diagnostics };
}

/**
 * Angular finds `input()`, `output()` and `model()` at build time. We compile in the browser (JIT),
 * so this adds the matching decorators - the same thing the Angular CLI does for unit tests.
 */
function signalApiTransformer(ts: typeof TS): TS.TransformerFactory<TS.SourceFile> {
  return (context) => (sourceFile) => {
    const f = context.factory;
    const decorator = (name: string, arg: TS.Expression) =>
      f.createDecorator(
        f.createCallExpression(
          f.createPropertyAccessExpression(f.createIdentifier('__ngCore'), name),
          undefined,
          [arg],
        ),
      );
    const visit = (node: TS.Node): TS.Node => {
      if (
        ts.isPropertyDeclaration(node) &&
        ts.isIdentifier(node.name) &&
        node.initializer &&
        ts.isCallExpression(node.initializer)
      ) {
        let callee = node.initializer.expression;
        const required = ts.isPropertyAccessExpression(callee) && callee.name.text === 'required';
        if (ts.isPropertyAccessExpression(callee)) callee = callee.expression;
        const api = ts.isIdentifier(callee) ? callee.text : '';
        const name = node.name.text;
        const decorators: TS.Decorator[] = [];
        if (api === 'input' || api === 'model') {
          decorators.push(
            decorator(
              'Input',
              f.createObjectLiteralExpression([
                f.createPropertyAssignment('isSignal', f.createTrue()),
                f.createPropertyAssignment('alias', f.createStringLiteral(name)),
                f.createPropertyAssignment('required', required ? f.createTrue() : f.createFalse()),
              ]),
            ),
          );
        }
        if (api === 'output') decorators.push(decorator('Output', f.createStringLiteral(name)));
        if (api === 'model')
          decorators.push(decorator('Output', f.createStringLiteral(`${name}Change`)));
        if (decorators.length) {
          return f.updatePropertyDeclaration(
            node,
            [...decorators, ...(node.modifiers ?? [])],
            node.name,
            node.questionToken ?? node.exclamationToken,
            node.type,
            node.initializer,
          );
        }
      }
      return ts.visitEachChild(node, visit, context);
    };
    return ts.visitNode(sourceFile, visit) as TS.SourceFile;
  };
}

/** Turns an Angular sample into JavaScript. Syntax errors are reported, types are not checked. */
export function compileAngular(ts: typeof TS, code: string): Compiled {
  const result = ts.transpileModule(code, {
    fileName: FILE,
    reportDiagnostics: true,
    compilerOptions: {
      target: ts.ScriptTarget.ES2022,
      module: ts.ModuleKind.CommonJS,
      experimentalDecorators: true,
    },
    transformers: { before: [signalApiTransformer(ts)] },
  });
  return {
    js: result.outputText,
    diagnostics: (result.diagnostics ?? []).map((d) => toDiagnostic(ts, d)),
  };
}
