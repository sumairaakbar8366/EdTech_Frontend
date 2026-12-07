import { describe, expect, it } from 'vitest';
import { ANSWERS, findAnswers, STARTERS } from '@/features/marketing/content/assistant.content';

const top = (s: string) => findAnswers(s)[0]?.q;

describe('help assistant', () => {
  it('finds the right answer for plain questions', () => {
    expect(top('how can I register my school')).toBe('How do I register my school?');
    expect(top('what is the price')).toBe('How much does it cost?');
    expect(top('can another school see my data')).toBe('Can another school see our data?');
    expect(top('do you have an android app')).toBe('Is there a mobile app?');
    expect(top('fees kaise manage hoti hain')).toBe('How are school fees managed?');
    expect(top('forgot my password')).toBe('I forgot my password or User ID');
  });
  it('says nothing when nothing fits', () => {
    expect(findAnswers('xyzzy plugh')).toEqual([]);
    expect(findAnswers('   ')).toEqual([]);
  });
  it('has every starter and a unique question each', () => {
    for (const s of STARTERS) expect(ANSWERS.some((a) => a.q === s)).toBe(true);
    expect(new Set(ANSWERS.map((a) => a.q)).size).toBe(ANSWERS.length);
  });
});
