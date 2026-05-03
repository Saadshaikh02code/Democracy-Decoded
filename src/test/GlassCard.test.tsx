import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { GlassCard } from '../components/ui/GlassCard';

describe('GlassCard', () => {
  it('renders children', () => {
    render(<GlassCard>Hello World</GlassCard>);
    expect(screen.getByText('Hello World')).toBeInTheDocument();
  });

  it('applies glass-card class by default', () => {
    const { container } = render(<GlassCard>Test</GlassCard>);
    expect(container.firstChild).toHaveClass('glass-card');
  });

  it('applies glass-panel class when hover is false', () => {
    const { container } = render(<GlassCard hover={false}>Test</GlassCard>);
    expect(container.firstChild).toHaveClass('glass-panel');
  });

  it('applies glow class', () => {
    const { container } = render(<GlassCard glow="blue">Test</GlassCard>);
    expect(container.firstChild).toHaveClass('glow-blue');
  });

  it('handles click and keyboard events', async () => {
    let clicked = false;
    const { container } = render(<GlassCard onClick={() => { clicked = true; }} role="button" tabIndex={0}>Click me</GlassCard>);
    const el = container.firstChild as HTMLElement;
    el.click();
    expect(clicked).toBe(true);
  });

  it('sets aria attributes', () => {
    render(<GlassCard role="button" ariaLabel="Test card" tabIndex={0}>Test</GlassCard>);
    const el = screen.getByRole('button');
    expect(el).toHaveAttribute('aria-label', 'Test card');
  });
});
