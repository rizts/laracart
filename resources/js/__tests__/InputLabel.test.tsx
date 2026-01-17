import { render, screen } from '@testing-library/react';
import InputLabel from '../Components/InputLabel';

describe('InputLabel', () => {
  it('renders without crashing', () => {
    render(<InputLabel>Label Text</InputLabel>);
    const labelElement = screen.getByText('Label Text');
    expect(labelElement).toBeInTheDocument();
  });

  it('displays value prop when provided', () => {
    const labelText = 'Email Address';
    render(<InputLabel value={labelText} />);
    
    const labelElement = screen.getByText(labelText);
    expect(labelElement).toBeInTheDocument();
  });

  it('displays children when value prop is not provided', () => {
    const labelText = 'Password';
    render(<InputLabel>{labelText}</InputLabel>);
    
    const labelElement = screen.getByText(labelText);
    expect(labelElement).toBeInTheDocument();
  });

  it('value prop takes precedence over children', () => {
    const valueText = 'Email';
    const childText = 'Password';
    
    render(
      <InputLabel value={valueText}>
        {childText}
      </InputLabel>
    );
    
    const labelElement = screen.getByText(valueText);
    expect(labelElement).toBeInTheDocument();
    expect(screen.queryByText(childText)).not.toBeInTheDocument();
  });

  it('applies default styling classes', () => {
    render(<InputLabel>Test Label</InputLabel>);
    const labelElement = screen.getByText('Test Label');
    
    expect(labelElement).toHaveClass('block');
    expect(labelElement).toHaveClass('text-sm');
    expect(labelElement).toHaveClass('font-medium');
    expect(labelElement).toHaveClass('text-gray-700');
  });

  it('applies custom className prop', () => {
    const customClass = 'custom-label-class';
    render(<InputLabel className={customClass}>Custom Label</InputLabel>);
    
    const labelElement = screen.getByText('Custom Label');
    expect(labelElement).toHaveClass(customClass);
  });

  it('passes additional props to the label element', () => {
    const testId = 'custom-label';
    render(<InputLabel data-testid={testId}>Additional Props</InputLabel>);
    
    const labelElement = screen.getByTestId(testId);
    expect(labelElement).toBeInTheDocument();
  });

  it('can be associated with an input using htmlFor', () => {
    const htmlForValue = 'email-input';
    render(<InputLabel htmlFor={htmlForValue}>Email</InputLabel>);
    
    const labelElement = screen.getByText('Email');
    expect(labelElement).toHaveAttribute('for', htmlForValue);
  });
});