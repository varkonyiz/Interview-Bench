// Runs the C# runner (the .NET runtime with the C# compiler) in a Web Worker.
// In a worker a crashed runtime, an endless loop or a stack overflow cannot freeze or break the page:
// the page simply stops the worker and starts a new one.
//
// Messages from the page:  { type: 'run', id, code }
// Messages to the page:    { type: 'ready' }
//                          { type: 'failed', message }          (the runtime could not start)
//                          { type: 'write', id, level, text }   (one line of console output)
//                          { type: 'result', id, json }         (compiler messages; see Runner.cs)
//                          { type: 'error', id, message }       (the run itself failed)
async function start() {
  const { dotnet } = await import('./_framework/dotnet.js');
  const runtime = await dotnet.create();
  runtime.setModuleImports('host', {
    write: (id, level, text) => postMessage({ type: 'write', id, level, text }),
  });
  const exports = await runtime.getAssemblyExports(runtime.getConfig().mainAssemblyName);
  return exports.Runner;
}

const runner = start();
runner.then(
  () => postMessage({ type: 'ready' }),
  (error) => postMessage({ type: 'failed', message: String(error?.message ?? error) }),
);

// Not `onmessage = ...`: the .NET runtime treats a worker with an onmessage handler as one of its own
// threads and waits for instructions that never come.
addEventListener('message', async ({ data }) => {
  if (data?.type !== 'run') return;
  try {
    const json = await (await runner).Run(data.id, data.code);
    postMessage({ type: 'result', id: data.id, json });
  } catch (error) {
    postMessage({ type: 'error', id: data.id, message: String(error?.message ?? error) });
  }
});
