import { render, screen } from '@testing-library/react';
import ApplicationLogo from '../Components/ApplicationLogo';

describe('ApplicationLogo', () => {
  it('renders without crashing', () => {
    render(<ApplicationLogo />);
    const logoElement = screen.getByTestId('application-logo'); // Use testId to find the element
    expect(logoElement).toBeInTheDocument();
  });

  it('applies custom className prop', () => {
    const customClass = 'custom-logo-class';
    render(<ApplicationLogo className={customClass} />);

    const logoElement = screen.getByTestId('application-logo');
    expect(logoElement).toHaveClass(customClass);
  });

  it('passes additional props to the SVG element', () => {
    const testId = 'application-logo';
    render(<ApplicationLogo data-testid={testId} />);

    const logoElement = screen.getByTestId(testId);
    expect(logoElement).toBeInTheDocument();
  });

  it('has correct viewBox attribute', () => {
    render(<ApplicationLogo />);

    const logoElement = screen.getByTestId('application-logo');
    expect(logoElement).toHaveAttribute('viewBox', '0 0 316 316');
  });
});