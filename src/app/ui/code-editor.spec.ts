import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { CodeEditor } from './code-editor';

@Component({
  imports: [CodeEditor],
  template: `<app-code-editor [(code)]="code" />`,
})
class Host {
  readonly code = signal('const a = 1;\nconst b = 2;\nconsole.log(a + b);');
}

describe('CodeEditor', () => {
  async function setup() {
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    const numbers = () =>
      [...element.querySelectorAll('.gutter span')].map((n) => n.textContent?.trim());
    const area = element.querySelector('textarea')!;
    return { fixture, element, numbers, area };
  }

  it('shows one line number per line', async () => {
    const { numbers } = await setup();
    expect(numbers()).toEqual(['1', '2', '3']);
  });

  it('updates the line numbers while typing', async () => {
    const { fixture, numbers, area } = await setup();
    area.value += '\nconsole.log(b);\n';
    area.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    expect(numbers()).toEqual(['1', '2', '3', '4', '5']);
    expect(fixture.componentInstance.code()).toContain('console.log(b);');
  });

  it('highlights the line with the cursor', async () => {
    const { fixture, element, area } = await setup();
    area.setSelectionRange(15, 15); // inside the second line
    area.dispatchEvent(new Event('click'));
    await fixture.whenStable();
    expect(element.querySelector('.gutter .current')?.textContent?.trim()).toBe('2');
    area.dispatchEvent(new Event('blur'));
    await fixture.whenStable();
    expect(element.querySelector('.gutter .current')).toBeNull();
  });
});
