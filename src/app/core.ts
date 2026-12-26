// Domain functions shared by the classic browser scripts. No browser dependencies.
type Question = readonly [prompt: string, suggestion: string];
type Questionnaire = readonly (readonly Question[])[];
type AnswerMap = Readonly<Record<number, number>>;
const QUESTIONS_PER_AREA = 5;
function rankAnswers(groups: Questionnaire, answers: AnswerMap, area: number) {
  const group = groups[area];
  if (!group || group.length !== QUESTIONS_PER_AREA)
    throw new RangeError('Expected a complete assessment area');
  return group
    .map(([q, act], index) => {
      const v = answers[area * QUESTIONS_PER_AREA + index];
      if (v === undefined || !Number.isInteger(v) || v < 0 || v > 4)
        throw new RangeError('Expected an answer between 0 and 4');
      return { q, act, v };
    })
    .sort((a, b) => b.v - a.v);
}
function areaScore(groups: Questionnaire, answers: AnswerMap, area: number): number {
  return rankAnswers(groups, answers, area).reduce((sum, item) => sum + item.v, 0);
}
// The two poses have matching frame counts. Reduced motion keeps the wings open.
function wingIndex(now: number, reduced: boolean, frameCount: number): number {
  if (reduced || frameCount < 2) return 0;
  const phase = (now * 2 * Math.PI) / 890 + 0.32 * Math.sin(now / 475);
  return Math.round((frameCount - 1) * 0.5 * (1 - Math.cos(phase)));
}

// Keep chat matching consistent with the existing English word stems.
const tokens = (s: string): string[] =>
  s
    .toLowerCase()
    .match(/[a-z]{3,}/g)
    ?.filter(
      (w) =>
        !'the and for that with how feel feels want what about can you this have from need help would like my please are will always really'
          .split(' ')
          .includes(w),
    )
    .map((w) => w.replace(/(ing|ed|s)$/, '')) || [];
