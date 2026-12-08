import {render, fireEvent} from '@testing-library/react';
import {vi} from 'vitest';
import {AtariButtonProps, AtariButton} from '../../src/components/AtariButton';

const setup = (props?: AtariButtonProps) => {
  const utils = render(<AtariButton {...props} />);
  const btn = utils.getByTestId('btn');
  const label = utils.getByTestId('txt');
  return {
    btn,
    label,
    ...utils,
  };
};

describe('AtariButton', () => {
  it('renders correctly', () => {
    const {btn} = setup({label: 'button'});
    expect(btn.tagName).toBe('BUTTON');
    expect(btn).toHaveClass('atari-button');
    expect(btn).toBeEnabled();
  });

  it('returns the correct label', () => {
    const labelTXT = 'Right';
    const {label} = setup({label: labelTXT});
    expect(label.textContent).toBe(labelTXT);
  });

  it('does not fire when disabled', () => {
    const onClick = vi.fn();
    const utils = render(<AtariButton label="No" onClick={onClick} disabled />);
    fireEvent.click(utils.getByTestId('btn'));
    expect(onClick).toBeCalledTimes(0);
  });

  it('fires when clicked', () => {
    const props: AtariButtonProps = {label: 'OK', onClick: vi.fn()};
    const {btn} = setup(props);
    expect(props.onClick).toBeCalledTimes(0);
    fireEvent.click(btn);
    expect(props.onClick).toBeCalledTimes(1);
  });
});
