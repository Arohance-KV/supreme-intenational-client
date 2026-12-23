import { livePrice, type ProductVariant } from './catalog';

const now = Date.parse('2026-06-01T00:00:00Z');
const variant = (over: Partial<ProductVariant>) => ({ price: 100, originalPrice: 120, flashSalePrice: null, flashSaleEndsAt: null, ...over }) as ProductVariant;

describe('livePrice', () => {
  it('uses the flash price while the sale runs', () => {
    expect(livePrice(variant({ flashSalePrice: 70, flashSaleEndsAt: '2026-06-01T01:00:00Z' }), now)).toEqual({ price: 70, compareAt: 100 });
  });
  it('goes back to the normal price once the sale ends', () => {
    expect(livePrice(variant({ flashSalePrice: 70, flashSaleEndsAt: '2026-05-31T23:59:59Z' }), now)).toEqual({ price: 100, compareAt: 120 });
  });
  it('ignores a flash price with no end time, like the server', () => {
    expect(livePrice(variant({ flashSalePrice: 70 }), now)).toEqual({ price: 100, compareAt: 120 });
  });
});
