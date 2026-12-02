import { describe, expect, it } from 'vitest';
import { adaptResolvedBranding } from './adapters';

// The live /api/v1/branding response for the house partner (still the original seed).
const live = {
  partner: { id: 'p1', name: 'Hub to Hub', slug: 'house', is_house: true },
  workspace: null,
  matched_domain: null,
  branding: { font: 'Plus Jakarta Sans', appName: 'Hub CRM', accentColor: '#4F46E5', primaryColor: '#4F46E5' },
};

describe('house brand', () => {
  it('shows HTH Solutions while the house branding is the original seed', () => {
    const b = adaptResolvedBranding(live).branding;
    expect(b.appName).toBe('HTH CRM');
    expect(b.logoUrl).toBe('/brand/hth-mark.svg');
    expect(b.primaryColor).toBe('#1B1F2A');
    expect(b.accentColor).toBe('#C8952E');
    expect(b.font).toBe('Plus Jakarta Sans');
  });

  it('keeps a house brand that was edited on purpose', () => {
    const b = adaptResolvedBranding({ ...live, branding: { appName: 'Acme CRM', primaryColor: '#0e7490' } }).branding;
    expect(b.appName).toBe('Acme CRM');
    expect(b.primaryColor).toBe('#0e7490');
  });

  it('never touches a partner brand', () => {
    const b = adaptResolvedBranding({ ...live, partner: { ...live.partner, is_house: false } }).branding;
    expect(b.appName).toBe('Hub CRM');
    expect(b.primaryColor).toBe('#4F46E5');
  });
});
