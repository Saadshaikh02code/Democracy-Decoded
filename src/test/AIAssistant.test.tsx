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
          order: vi.fn().mockReturnValue({
            limit: vi.fn().mockResolvedValue({ data: [] }),
          }),
          maybeSingle: vi.fn().mockResolvedValue({ data: null }),
        }),
      }),
      insert: vi.fn().mockResolvedValue({ data: null }),
      delete: vi.fn().mockReturnValue({
        eq: vi.fn().mockResolvedValue({ data: null }),
      }),
    }),
  },
}));

describe('AIAssistant', () => {
  it('renders the floating button', async () => {
    const { AIAssistant } = await import('../components/ai/AIAssistant');
    render(<AIAssistant />);
    expect(screen.getByLabelText('Open AI civic assistant')).toBeInTheDocument();
  });

  it('has correct aria-label on the button', async () => {
    const { AIAssistant } = await import('../components/ai/AIAssistant');
    render(<AIAssistant />);
    const btn = screen.getByLabelText('Open AI civic assistant');
    expect(btn).toBeInTheDocument();
    expect(btn.tagName).toBe('BUTTON');
  });
});
