import * as React from 'react';
import renderer, { act } from 'react-test-renderer';

jest.mock('@/src/data/rnmmkv/storage', () => ({
  __esModule: true,
  default: {
    getString: jest.fn(() => undefined),
    set: jest.fn(),
    delete: jest.fn(),
  },
}));

import { ThemeProvider } from '@/src/contexts/ThemeContext';
import { ThemedText } from '../ThemedText';

it(`renders correctly`, () => {
  let root!: renderer.ReactTestRenderer;
  act(() => {
    root = renderer.create(
      <ThemeProvider>
        <ThemedText>Snapshot test!</ThemedText>
      </ThemeProvider>
    );
  });

  expect(root.toJSON()).toMatchSnapshot();
});
