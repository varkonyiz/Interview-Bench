import { Question } from '../../../core/question';

export default {
  slug: 'structural-typing',
  title: 'Structural typing',
  kind: 'ts',
  level: 'junior',
  question: 'Both calls pass the same object. Which one does TypeScript accept, and why?',
  code: `interface Point { x: number; y: number; }

function show(point: Point) {
  console.log(point.x, point.y);
}

const point3d = { x: 1, y: 2, z: 3 };
show(point3d);
show({ x: 1, y: 2, z: 3 });`,
  hint: 'TypeScript compares shapes, not names. Object literals get one extra check.',
  answer: [
    'Line 8 is fine: `point3d` has everything a `Point` needs. Extra properties do not hurt.',
    'Line 9 is an error: an object literal passed directly may not have unknown properties. This catches typos.',
    'This is structural typing ("duck typing"): `point3d` never said it is a `Point`.',
    'Both calls print `1 2`.',
  ],
} satisfies Question;
