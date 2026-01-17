import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Checkbox from '../Components/Checkbox';

describe('Checkbox', () => {
  it('renders without crashing', () => {
    render(<Checkbox />);
    const checkboxElement = screen.getByRole('checkbox');
    expect(checkboxElement).toBeInTheDocument();
  });

  it('applies default styling classes', () => {
    render(<Checkbox />);
    const checkboxElement = screen.getByRole('checkbox');
    
    expect(checkboxElement).toHaveClass('rounded');
    expect(checkboxElement).toHaveClass('border-gray-300');
    expect(checkboxElement).toHaveClass('text-indigo-600');
    expect(checkboxElement).toHaveClass('shadow-sm');
    expect(checkboxElement).toHaveClass('focus:ring-indigo-500');
  });

  it('applies custom className prop', () => {
    const customClass = 'custom-checkbox-class';
    render(<Checkbox className={customClass} />);
    
    const checkboxElement = screen.getByRole('checkbox');
    expect(checkboxElement).toHaveClass(customClass);
  });

  it('can be checked and unchecked', async () => {
    const user = userEvent.setup();
    render(<Checkbox data-testid="test-checkbox" />);
    
    const checkboxElement = screen.getByTestId('test-checkbox');
    expect(checkboxElement).not.toBeChecked();
    
    await user.click(checkboxElement);
    expect(checkboxElement).toBeChecked();
    
    await user.click(checkboxElement);
    expect(checkboxElement).not.toBeChecked();
  });

  it('passes additional props to the input element', () => {
    const testId = 'custom-checkbox';
    render(<Checkbox data-testid={testId} id="unique-id" />);
    
    const checkboxElement = screen.getByTestId(testId);
    expect(checkboxElement).toHaveAttribute('id', 'unique-id');
  });
});