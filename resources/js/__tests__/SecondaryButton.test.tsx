import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import SecondaryButton from '../Components/SecondaryButton';

describe('SecondaryButton', () => {
  it('renders without crashing', () => {
    render(<SecondaryButton>Cancel</SecondaryButton>);
    const buttonElement = screen.getByRole('button', { name: /cancel/i });
    expect(buttonElement).toBeInTheDocument();
  });

  it('defaults to type="button"', () => {
    render(<SecondaryButton>Action</SecondaryButton>);
    const buttonElement = screen.getByRole('button');
    
    expect(buttonElement).toHaveAttribute('type', 'button');
  });

  it('allows custom type attribute', () => {
    render(<SecondaryButton type="submit">Submit</SecondaryButton>);
    const buttonElement = screen.getByRole('button');
    
    expect(buttonElement).toHaveAttribute('type', 'submit');
  });

  it('displays children content', () => {
    const buttonText = 'Go Back';
    render(<SecondaryButton>{buttonText}</SecondaryButton>);
    
    const buttonElement = screen.getByRole('button', { name: buttonText });
    expect(buttonElement).toHaveTextContent(buttonText);
  });

  it('applies default secondary styling classes', () => {
    render(<SecondaryButton>Secondary</SecondaryButton>);
    const buttonElement = screen.getByRole('button');
    
    expect(buttonElement).toHaveClass('inline-flex');
    expect(buttonElement).toHaveClass('items-center');
    expect(buttonElement).toHaveClass('rounded-md');
    expect(buttonElement).toHaveClass('border-gray-300');
    expect(buttonElement).toHaveClass('bg-white');
    expect(buttonElement).toHaveClass('text-gray-700');
  });

  it('applies disabled styling when disabled prop is true', () => {
    render(<SecondaryButton disabled>Inactive</SecondaryButton>);
    const buttonElement = screen.getByRole('button');
    
    expect(buttonElement).toHaveClass('opacity-25');
    expect(buttonElement).toBeDisabled();
  });

  it('applies custom className prop', () => {
    const customClass = 'custom-secondary-button';
    render(<SecondaryButton className={customClass}>Secondary</SecondaryButton>);
    
    const buttonElement = screen.getByRole('button');
    expect(buttonElement).toHaveClass(customClass);
  });

  it('calls onClick handler when clicked', async () => {
    const user = userEvent.setup();
    const handleClick = jest.fn();
    render(
      <SecondaryButton onClick={handleClick}>
        Secondary Action
      </SecondaryButton>
    );
    
    const buttonElement = screen.getByRole('button');
    await user.click(buttonElement);
    
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('does not call onClick handler when disabled', async () => {
    const user = userEvent.setup();
    const handleClick = jest.fn();
    render(
      <SecondaryButton onClick={handleClick} disabled>
        Disabled Secondary
      </SecondaryButton>
    );
    
    const buttonElement = screen.getByRole('button');
    await user.click(buttonElement);
    
    expect(handleClick).not.toHaveBeenCalled();
  });
});