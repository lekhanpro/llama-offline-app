import { BackHandler } from 'react-native';
import { act, fireEvent, render, screen } from '@testing-library/react-native';
import App from '../App';

jest.mock('react-native-safe-area-context', () =>
  require('react-native-safe-area-context/jest/mock').default
);

const press = (role, name) => fireEvent.press(screen.getByRole(role, { name }));

async function openModelSelect() {
  await render(<App />);
  await press('button', 'Get Started');
  await press('button', 'Continue to Model Selection');
}

test('opens on the welcome screen', async () => {
  await render(<App />);
  expect(screen.getByRole('header', { name: 'Offline AI Assistant' })).toBeOnTheScreen();
});

test('walks from welcome to model selection and back', async () => {
  await openModelSelect();
  expect(screen.getByRole('header', { name: 'Choose Your AI' })).toBeOnTheScreen();

  await press('button', 'Back');
  expect(screen.getByRole('header', { name: 'Quick Setup' })).toBeOnTheScreen();

  await press('button', 'Back');
  expect(screen.getByRole('header', { name: 'Offline AI Assistant' })).toBeOnTheScreen();
});

test('Android back retraces the flow, then leaves the app', async () => {
  const handlers = new Set();
  const spy = jest.spyOn(BackHandler, 'addEventListener').mockImplementation((_, handler) => {
    handlers.add(handler);
    return { remove: () => handlers.delete(handler) };
  });
  const goBack = () => act(() => [...handlers].forEach((handler) => handler()));

  await openModelSelect();
  await goBack();
  expect(screen.getByRole('header', { name: 'Quick Setup' })).toBeOnTheScreen();
  await goBack();
  expect(screen.getByRole('header', { name: 'Offline AI Assistant' })).toBeOnTheScreen();
  expect(handlers.size).toBe(0);
  spy.mockRestore();
});

test('selects one model at a time and remembers it across screens', async () => {
  await openModelSelect();
  expect(screen.queryByRole('radio', { checked: true })).toBeNull();

  await press('radio', /^TinyLlama/);
  await press('radio', /^Phi-2/);
  expect(screen.getAllByRole('radio', { checked: true })).toHaveLength(1);

  await press('button', 'Back');
  await press('button', 'Continue to Model Selection');
  expect(screen.getByRole('radio', { name: /^Phi-2/ })).toBeChecked();
  expect(screen.getByText('✓ Selected')).toBeOnTheScreen();
});

test('every dev menu entry opens a screen', async () => {
  await render(<App />);
  for (const [entry, text] of [
    ['Simple Test', 'Modular Architecture'],
    ['Model Select', 'Choose Your AI'],
    ['Setup Guide', 'Quick Setup'],
    ['Welcome', 'Offline AI Assistant'],
  ]) {
    await press('button', 'Dev menu');
    await fireEvent.press(screen.getByText(entry));
    expect(screen.getByText(text)).toBeOnTheScreen();
    expect(screen.queryByText('Dev Menu')).toBeNull();
  }
});

test('hides the dev menu in release builds', async () => {
  global.__DEV__ = false;
  try {
    await render(<App />);
    expect(screen.queryByRole('button', { name: 'Dev menu' })).toBeNull();
  } finally {
    global.__DEV__ = true;
  }
});
