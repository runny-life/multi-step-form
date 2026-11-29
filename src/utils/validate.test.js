import { describe, expect, it } from 'vitest';
import { validateInfo } from './validate';

const valid = { name: 'Stephen King', email: 'stephen@lorem.com', phone: '+1 234 567 890' };

describe('validateInfo', () => {
  it('returns no errors for valid data', () => {
    expect(validateInfo(valid)).toEqual({});
  });

  it('requires all fields', () => {
    expect(validateInfo({ name: '', email: '', phone: '' })).toEqual({
      name: 'This field is required',
      email: 'This field is required',
      phone: 'This field is required',
    });
  });

  it('treats whitespace-only values as empty', () => {
    expect(validateInfo({ ...valid, name: '   ' }).name).toBe('This field is required');
  });

  it('rejects malformed email', () => {
    expect(validateInfo({ ...valid, email: 'stephen@lorem' }).email).toBe('Invalid email address');
    expect(validateInfo({ ...valid, email: 'stephen.lorem.com' }).email).toBe(
      'Invalid email address',
    );
  });

  it('rejects malformed phone', () => {
    expect(validateInfo({ ...valid, phone: 'abc' }).phone).toBe('Invalid phone number');
  });
});
