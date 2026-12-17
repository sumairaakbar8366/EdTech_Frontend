import { afterEach, describe, expect, it, vi } from 'vitest';

/** Inside the phone app no screen may offer to buy a plan; on the website everything stays as it was. */
describe('planPurchaseHidden', () => {
  afterEach(() => { vi.unstubAllGlobals(); vi.resetModules(); });

  it('is false in an ordinary browser, and when there is no window at all', async () => {
    vi.stubGlobal('window', {});
    const { planPurchaseHidden } = await import('./nativeBridge');
    expect(planPurchaseHidden()).toBe(false);
    vi.unstubAllGlobals();
    vi.resetModules();
    const again = await import('./nativeBridge');
    expect(again.planPurchaseHidden()).toBe(false);
  });

  it('is true only inside the app (its web view and its own marker)', async () => {
    vi.stubGlobal('window', { ReactNativeWebView: { postMessage: () => undefined }, __skoolApp: { version: '1.0.0', platform: 'android' } });
    const { planPurchaseHidden } = await import('./nativeBridge');
    expect(planPurchaseHidden()).toBe(true);
  });

  it('is false in some other web view that is not our app', async () => {
    vi.stubGlobal('window', { ReactNativeWebView: { postMessage: () => undefined } });
    const { planPurchaseHidden } = await import('./nativeBridge');
    expect(planPurchaseHidden()).toBe(false);
  });
});
