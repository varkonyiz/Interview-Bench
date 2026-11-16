// Builds the C# runner (Roslyn on WebAssembly) and copies it to public/csharp, where the app loads it from.
// Needs the .NET 10 SDK: https://dotnet.microsoft.com/download
import { execFileSync } from 'node:child_process';
import { cpSync, rmSync } from 'node:fs';

const project = 'csharp-runner';
const output = `${project}/out`;

rmSync(output, { recursive: true, force: true });
execFileSync('dotnet', ['publish', project, '-c', 'Release', '-o', output], { stdio: 'inherit' });
rmSync('public/csharp', { recursive: true, force: true });
cpSync(`${output}/wwwroot`, 'public/csharp', { recursive: true });
console.log('C# runner is ready in public/csharp');
