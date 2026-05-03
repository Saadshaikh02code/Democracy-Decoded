import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ScrollReveal } from '../components/ui/ScrollReveal';

describe('ScrollReveal', () => {
  it('renders children', () => {
    render(<ScrollReveal>Content</ScrollReveal>);
    expect(screen.getByText('Content')).toBeInTheDocument();
  });

  it('applies scroll-reveal class by default', () => {
    const { container } = render(<ScrollReveal>Test</ScrollReveal>);
    expect(container.firstChild).toHaveClass('scroll-reveal');
  });

  it('applies direction class for left', () => {
    const { container } = render(<ScrollReveal direction="left">Test</ScrollReveal>);
    expect(container.firstChild).toHaveClass('scroll-reveal-left');
  });

  it('applies direction class for right', () => {
    const { container } = render(<ScrollReveal direction="right">Test</ScrollReveal>);
    expect(container.firstChild).toHaveClass('scroll-reveal-right');
  });

  it('applies custom className', () => {
    const { container } = render(<ScrollReveal className="custom-class">Test</ScrollReveal>);
    expect(container.firstChild).toHaveClass('custom-class');
  });
});
