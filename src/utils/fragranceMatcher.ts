/**
 * Interactive scent profiling matcher for Ice Nova and Royal Musc
 */

export interface QuizAnswers {
  personality?: string;
  occasion?: string;
  intensity?: string;
}

export function matchFragranceSlug(answers: QuizAnswers): string {
  const { personality, occasion } = answers;

  // Ice Nova (Masculine / Fresh / Magnetic / Bold Woods)
  if (
    personality === 'fresh-magnetic' ||
    personality === 'bold-commanding' ||
    occasion === 'daytime-fresh' ||
    occasion === 'evening-gala'
  ) {
    return 'ice-nova';
  }

  // Royal Musc (Feminine / Soft Alluring / Sensual Velvet Musk)
  return 'royal-musc';
}
