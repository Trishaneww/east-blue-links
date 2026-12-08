import { describe, expect, it } from 'vitest';

import { fitPhotoSize } from '@/lib/photo-size';

describe('fitPhotoSize', () => {
  it('shrinks wide photos to the max width and keeps the shape', () => {
    expect(fitPhotoSize(4032, 3024, 1600)).toEqual({ width: 1600, height: 1200 });
  });

  it('leaves smaller photos alone', () => {
    expect(fitPhotoSize(1200, 1600, 1600)).toEqual({ width: 1200, height: 1600 });
  });
});
