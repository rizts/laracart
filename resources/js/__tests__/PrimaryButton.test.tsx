import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import PrimaryButton from '../Components/PrimaryButton';

describe('PrimaryButton', () => {
  it('renders without crashing', () => {
    render(<PrimaryButton>Click me</PrimaryButton>);
    const buttonElement = screen.getByRole('button', { name: /click me/i });
    expect(buttonElement).toBeInTheDocument();
  });

  it('displays children content', () => {
    const buttonText = 'Submit Form';
    render(<PrimaryButton>{buttonText}</PrimaryButton>);
    
    const buttonElement = screen.getByRole('button', { name: buttonText });
    expect(buttonElement).toHaveTextContent(buttonText);
  });

  it('applies default styling classes', () => {
    render(<PrimaryButton>Test</PrimaryButton>);
    const buttonElement = screen.getByRole('button');
    
    expect(buttonElement).toHaveClass('inline-flex');
    expect(buttonElement).toHaveClass('items-center');
    expect(buttonElement).toHaveClass('rounded-md');
    expect(buttonElement).toHaveClass('bg-gray-800');
    expect(buttonElement).toHaveClass('text-white');
  });

  it('applies disabled styling when disabled prop is true', () => {
    render(<PrimaryButton disabled>Disabled Button</PrimaryButton>);
    const buttonElement = screen.getByRole('button');
    
    expect(buttonElement).toHaveClass('opacity-25');
    expect(buttonElement).toBeDisabled();
  });

  it('does not apply disabled styling when disabled prop is false', () => {
    render(<PrimaryButton disabled={false}>Enabled Button</PrimaryButton>);
    const buttonElement = screen.getByRole('button');
    
    expect(buttonElement).not.toHaveClass('opacity-25');
    expect(buttonElement).not.toBeDisabled();
  });

  it('applies custom className prop', () => {
    const customClass = 'custom-button-class';
    render(<PrimaryButton className={customClass}>Custom Button</PrimaryButton>);
    
    const buttonElement = screen.getByRole('button');
    expect(buttonElement).toHaveClass(customClass);
  });

  it('calls onClick handler when clicked', async () => {
    const user = userEvent.setup();
    const handleClick = jest.fn();
    render(
      <PrimaryButton onClick={handleClick}>
        Clickable Button
      </PrimaryButton>
    );
    
    const buttonElement = screen.getByRole('button');
    await user.click(buttonElement);
    
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('does not call onClick handler when disabled', async () => {
    const user = userEvent.setup();
    const handleClick = jest.fn();
    render(
      <PrimaryButton onClick={handleClick} disabled>
        Disabled Button
      </PrimaryButton>
    );
    
    const buttonElement = screen.getByRole('button');
    await user.click(buttonElement);
    
    expect(handleClick).not.toHaveBeenCalled();
  });
});