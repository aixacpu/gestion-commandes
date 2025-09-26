import { TotalPipe } from './total.pipe';

describe('TotalPipe', () => {
  let pipe: TotalPipe;

  beforeEach(() => {
    pipe = new TotalPipe();
  });

  it('devrait calculer 3 × 8 = 24 €', () => {
    expect(pipe.transform(3, 8)).toBe('24 €');
  });

  it('devrait calculer 5 × 10 = 50 €', () => {
    expect(pipe.transform(5, 10)).toBe('50 €');
  });
});
