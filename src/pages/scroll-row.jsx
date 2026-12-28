// ScrollRow: a horizontal strip with controls at its ends.

import { $signal, $read, $write } from 'rrx-core';
import { $active } from 'ren-core';
import { ScrollRow, Badge, Button, Row, Stack, Text } from 'rui-core';

const TAGS = ['Apple', 'Banana', 'Cherry', 'Grape', 'Lemon', 'Lime', 'Mango', 'Melon', 'Orange', 'Papaya', 'Peach', 'Pear', 'Plum', 'Quince'];

/** A row that keeps the tag chosen in sight. */
function Chosen() {
  const chosen = $signal($active(), 'Orange');
  /** @type {Map<string, any>} */
  const nodes = new Map();
  const press = (/** @type {number} */ by) => $write(chosen, TAGS[(TAGS.indexOf($read(chosen)) + by + TAGS.length) % TAGS.length]);
  return (
    <Stack gap="xs">
      <Row gap="xs">
        <Button size="sm" variant="outline" onPress={() => press(-1)}>
          Previous
        </Button>
        <Button size="sm" variant="outline" onPress={() => press(1)}>
          Next
        </Button>
      </Row>
      <ScrollRow w={400} bars={false} inView={() => nodes.get($read(chosen))}>
        {TAGS.map(tag => (
          <Button ref={(/** @type {any} */ node) => void nodes.set(tag, node)} size="sm" mr="xs" variant={() => ($read(chosen) === tag ? 'soft' : 'ghost')} onPress={() => $write(chosen, tag)}>
            {tag}
          </Button>
        ))}
      </ScrollRow>
    </Stack>
  );
}

/** @type {import('../site.js').PageRecord} */
export default {
  id: 'scroll-row',
  group: 'structure',
  title: 'ScrollRow',
  description:
    'A horizontal strip that scrolls: chevron controls at the ends while there is more, the wheel (its vertical turn scrolls across too), and dragging. It is a Scroll along x; its controls follow the scroll position and the resizes of the strip and its content (`onResize`), the same on every renderer.',
  props: [
    { name: 'step', type: 'number', default: 'the visible width × `ratios.pad` (¾)', description: 'Pixels a control press scrolls, animated over the base motion (190 ms); by default three quarters of what shows, so a quarter stays in view as the place kept.' },
    { name: 'buttonSize', type: "'xs' | 'sm' | 'md' | 'lg' | 'xl' | number", default: "'md'", description: 'The size of the controls: a step of the theme’s `sizes.icon`, or pixels.' },
    { name: 'draggable', type: 'boolean', default: 'false', description: 'Dragging the strip scrolls it.' },
    { name: 'previousIcon', type: 'any', description: 'Replaces the start chevron.' },
    { name: 'nextIcon', type: 'any', description: 'Replaces the end chevron.' },
    { name: 'bars', type: 'boolean | { thin, color, track }', default: 'the renderer’s bar', description: 'As ScrollBox’s: false hides the bar (the chevrons, wheel, touch and drag still scroll it), or its width and colors.' },
    { name: 'inView', type: 'node | (() => node)', description: 'A node of its content, from its ref, kept in sight and clear of the controls: the strip alone moves, as little as shows it, as another is given, and as the strip or its content is laid out or resized unless the user has scrolled it elsewhere since.' },
    { name: 'children', type: 'any', description: 'The strip’s content, in a row.' },
    { name: 'style props', type: 'm, w, …', description: 'As Box.' },
  ],
  demos: [
    {
      title: 'Tags with controls',
      code: `
const TAGS = ['Apple', 'Banana', 'Cherry', 'Grape', 'Lemon', 'Lime', 'Mango', 'Melon', 'Orange', 'Papaya', 'Peach', 'Pear', 'Plum', 'Quince'];

function Demo() {
  return (
    <Stack gap="xs">
      <Text size="sm" fg="quiet">Press a chevron or use the wheel</Text>
      <ScrollRow w={400} step={150}>
        {TAGS.map(tag => <Badge variant="soft" mr="xs">{tag}</Badge>)}
      </ScrollRow>
    </Stack>
  );
}`,
      view: () => (
        <Stack gap="xs">
          <Text size="sm" fg="quiet">
            Press a chevron or use the wheel
          </Text>
          <ScrollRow w={400} step={150}>
            {TAGS.map(tag => (
              <Badge variant="soft" mr="xs">
                {tag}
              </Badge>
            ))}
          </ScrollRow>
        </Stack>
      ),
      height: 80,
    },
    {
      title: 'Draggable, small controls',
      code: `
function Demo() {
  return (
    <Stack gap="xs">
      <Text size="sm" fg="quiet">Drag the strip</Text>
      <ScrollRow w={400} draggable buttonSize="sm">
        {TAGS.map(tag => <Button size="sm" dense variant="neutral" mr="xs">{tag}</Button>)}
      </ScrollRow>
    </Stack>
  );
}`,
      view: () => (
        <Stack gap="xs">
          <Text size="sm" fg="quiet">
            Drag the strip
          </Text>
          <ScrollRow w={400} draggable buttonSize="sm">
            {TAGS.map(tag => (
              <Button size="sm" dense variant="neutral" mr="xs">
                {tag}
              </Button>
            ))}
          </ScrollRow>
        </Stack>
      ),
      height: 80,
    },
    {
      title: 'Without its bar',
      code: `
function Demo() {
  return (
    <Stack gap="xs">
      <Text size="sm" fg="quiet">No bar: the chevrons, wheel and drag scroll it</Text>
      <ScrollRow w={400} bars={false} draggable>
        {TAGS.map(tag => <Badge variant="outline" mr="xs">{tag}</Badge>)}
      </ScrollRow>
    </Stack>
  );
}`,
      view: () => (
        <Stack gap="xs">
          <Text size="sm" fg="quiet">
            No bar: the chevrons, wheel and drag scroll it
          </Text>
          <ScrollRow w={400} bars={false} draggable>
            {TAGS.map(tag => (
              <Badge variant="outline" mr="xs">
                {tag}
              </Badge>
            ))}
          </ScrollRow>
        </Stack>
      ),
      height: 70,
    },
    {
      title: 'The chosen one in sight',
      code: `
function Demo() {
  const chosen = $signal($active(), 'Orange');
  const nodes = new Map();
  const press = by => $write(chosen, TAGS[(TAGS.indexOf($read(chosen)) + by + TAGS.length) % TAGS.length]);
  return (
    <Stack gap="xs">
      <Row gap="xs">
        <Button size="sm" variant="outline" onPress={() => press(-1)}>Previous</Button>
        <Button size="sm" variant="outline" onPress={() => press(1)}>Next</Button>
      </Row>
      <ScrollRow w={400} bars={false} inView={() => nodes.get($read(chosen))}>
        {TAGS.map(tag => (
          <Button ref={node => void nodes.set(tag, node)} size="sm" mr="xs"
            variant={() => ($read(chosen) === tag ? 'soft' : 'ghost')} onPress={() => $write(chosen, tag)}>{tag}</Button>
        ))}
      </ScrollRow>
    </Stack>
  );
}`,
      view: () => <Chosen />,
      height: 110,
    },
  ],
};
