import { Question } from '../../../core/question';

export default {
  slug: 'single-responsibility',
  title: 'S: single responsibility',
  kind: 'ts',
  question:
    'How many different jobs does this class do? Who might ask for a change in each of them?',
  code: `class Report {
  constructor(private lines: string[]) {}
  format() { return this.lines.map((line) => '- ' + line).join(', '); }
  save() { console.log('saving to disk...'); }
  email(to: string) { console.log('sending to ' + to); }
}
const report = new Report(['sales up', 'costs down']);
console.log(report.format());
report.save();`,
  hint: 'Layout, storage, e-mail: do these change for the same reason?',
  answer: [
    'Three jobs: formatting, saving and sending.',
    'Single responsibility: a class should have one reason to change.',
    'Here a new e-mail provider, a new file format and a new layout all touch the same class.',
    'Fix: split it, e.g. `ReportFormatter`, `ReportStorage`, `Mailer`. Each is small and easy to test.',
  ],
  alternatives: [
    {
      kind: 'csharp',
      code: `var report = new Report(["sales up", "costs down"]);
Console.WriteLine(report.Format());
report.Save();

class Report(string[] lines)
{
    public string Format() => string.Join(", ", lines.Select(line => "- " + line));
    public void Save() => Console.WriteLine("saving to disk...");
    public void Email(string to) => Console.WriteLine("sending to " + to);
}`,
    },
  ],
} satisfies Question;
