import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import DangerButton from '../Components/DangerButton';

describe('DangerButton', () => {
  it('renders without crashing', () => {
    render(<DangerButton>Delete Item</DangerButton>);
    const buttonElement = screen.getByRole('button', { name: /delete item/i });
    expect(buttonElement).toBeInTheDocument();
  });

  it('displays children content', () => {
    const buttonText = 'Delete Account';
    render(<DangerButton>{buttonText}</DangerButton>);
    
    const buttonElement = screen.getByRole('button', { name: buttonText });
    expect(buttonElement).toHaveTextContent(buttonText);
  });

  it('applies default danger styling classes', () => {
    render(<DangerButton>Danger</DangerButton>);
    const buttonElement = screen.getByRole('button');
    
    expect(buttonElement).toHaveClass('inline-flex');
    expect(buttonElement).toHaveClass('items-center');
    expect(buttonElement).toHaveClass('rounded-md');
    expect(buttonElement).toHaveClass('bg-red-600');
    expect(buttonElement).toHaveClass('text-white');
  });

  it('applies disabled styling when disabled prop is true', () => {
    render(<DangerButton disabled>Dangerous Action</DangerButton>);
    const buttonElement = screen.getByRole('button');
    
    expect(buttonElement).toHaveClass('opacity-25');
    expect(buttonElement).toBeDisabled();
  });

  it('applies custom className prop', () => {
    const customClass = 'custom-danger-button';
    render(<DangerButton className={customClass}>Danger</DangerButton>);
    
    const buttonElement = screen.getByRole('button');
    expect(buttonElement).toHaveClass(customClass);
  });

  it('calls onClick handler when clicked', async () => {
    const user = userEvent.setup();
    const handleClick = jest.fn();
    render(
      <DangerButton onClick={handleClick}>
        Dangerous Action
      </DangerButton>
    );
    
    const buttonElement = screen.getByRole('button');
    await user.click(buttonElement);
    
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('does not call onClick handler when disabled', async () => {
    const user = userEvent.setup();
    const handleClick = jest.fn();
    render(
      <DangerButton onClick={handleClick} disabled>
        Disabled Danger
      </DangerButton>
    );
    
    const buttonElement = screen.getByRole('button');
    await user.click(buttonElement);
    
    expect(handleClick).not.toHaveBeenCalled();
  });
});