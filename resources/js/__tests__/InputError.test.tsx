import { render, screen } from '@testing-library/react';
import InputError from '../Components/InputError';

describe('InputError', () => {
  it('renders error message when message prop is provided', () => {
    const errorMessage = 'This field is required';
    render(<InputError message={errorMessage} />);
    
    const errorElement = screen.getByText(errorMessage);
    expect(errorElement).toBeInTheDocument();
  });

  it('does not render when message prop is not provided', () => {
    render(<InputError />);
    
    // Since the component returns null when no message is provided,
    // there should be no visible elements from this component
    const errorElements = document.querySelectorAll('p');
    expect(errorElements.length).toBe(0);
  });

  it('does not render when message prop is an empty string', () => {
    render(<InputError message="" />);
    
    const errorElements = document.querySelectorAll('p');
    expect(errorElements.length).toBe(0);
  });

  it('applies default error styling classes', () => {
    const errorMessage = 'Error occurred';
    render(<InputError message={errorMessage} />);
    
    const errorElement = screen.getByText(errorMessage);
    expect(errorElement).toHaveClass('text-sm');
    expect(errorElement).toHaveClass('text-red-600');
  });

  it('applies custom className prop', () => {
    const customClass = 'custom-error-class';
    const errorMessage = 'Custom error';
    render(<InputError message={errorMessage} className={customClass} />);
    
    const errorElement = screen.getByText(errorMessage);
    expect(errorElement).toHaveClass(customClass);
  });

  it('passes additional props to the paragraph element', () => {
    const testId = 'error-message';
    const errorMessage = 'Test error';
    render(<InputError message={errorMessage} data-testid={testId} />);
    
    const errorElement = screen.getByTestId(testId);
    expect(errorElement).toBeInTheDocument();
  });

  it('renders as a paragraph element', () => {
    const errorMessage = 'Paragraph test';
    render(<InputError message={errorMessage} />);
    
    const errorElement = screen.getByText(errorMessage);
    expect(errorElement.tagName).toBe('P');
  });
});