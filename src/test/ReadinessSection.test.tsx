import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';

vi.mock('../lib/supabase', () => ({
  supabase: {
    auth: {
      getUser: vi.fn().mockResolvedValue({ data: { user: null } }),
      getSession: vi.fn().mockResolvedValue({ data: { session: null } }),
      onAuthStateChange: vi.fn().mockReturnValue({ data: { subscription: { unsubscribe: vi.fn() } } }),
    },
    from: vi.fn().mockReturnValue({
      select: vi.fn().mockReturnValue({
        eq: vi.fn().mockReturnValue({
          maybeSingle: vi.fn().mockResolvedValue({ data: null }),
        }),
      }),
      update: vi.fn().mockReturnValue({
        eq: vi.fn().mockReturnValue({
          select: vi.fn().mockReturnValue({
            maybeSingle: vi.fn().mockResolvedValue({ data: null }),
          }),
        }),
      }),
    }),
  },
}));

describe('ReadinessSection', () => {
  it('renders the section heading', async () => {
    const { ReadinessSection } = await import('../components/sections/ReadinessSection');
    render(<ReadinessSection />);
    expect(screen.getByRole('heading', { level: 2 })).toBeInTheDocument();
  });

  it('renders achievement badges section', async () => {
    const { ReadinessSection } = await import('../components/sections/ReadinessSection');
    render(<ReadinessSection />);
    expect(screen.getByText(/Achievement Badges/i)).toBeInTheDocument();
  });

  it('renders AI recommendation section', async () => {
    const { ReadinessSection } = await import('../components/sections/ReadinessSection');
    render(<ReadinessSection />);
    expect(screen.getByText(/AI Recommendation/i)).toBeInTheDocument();
  });

  it('renders score breakdown', async () => {
    const { ReadinessSection } = await import('../components/sections/ReadinessSection');
    render(<ReadinessSection />);
    expect(screen.getByText(/Score Breakdown/i)).toBeInTheDocument();
  });

  it('renders all badge names', async () => {
    const { ReadinessSection } = await import('../components/sections/ReadinessSection');
    render(<ReadinessSection />);
    expect(screen.getByText('First Step')).toBeInTheDocument();
    expect(screen.getByText('Voter Ready')).toBeInTheDocument();
    expect(screen.getByText('Civic Scholar')).toBeInTheDocument();
  });
});
