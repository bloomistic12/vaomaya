const prompts = {
  wellbeing: {
    uncertain: 'What might make today feel a little lighter?',
    stretched: 'What could wait ten minutes?',
    stuck: 'When did I last feel like myself? What helped?',
    ready: 'What new habit would make this change feel sustainable rather than sudden?',
  },
  relationships: {
    uncertain: 'What do I need, whatever the other person’s answer may be?',
    stretched:
      'Which boundary or honest conversation might give this relationship more room to breathe?',
    stuck: 'What keeps repeating? What might a different response sound like?',
    ready: 'What would mutual care look like in one specific moment this week?',
  },
  money: {
    uncertain: 'Which money question has a clear first step?',
    stretched: 'Which small money task could bring a little clarity in fifteen minutes?',
    stuck: 'Which belief about money is worth a closer look?',
    ready: 'What small action fits this financial intention?',
  },
  career: {
    uncertain: 'Which value matters most in this decision?',
    stretched: 'What could be paused or shared to make space for a decision?',
    stuck: 'What still feels meaningful at work? What needs to change?',
    ready: 'What is one small way to try this new direction?',
  },
};
prompts.business = {
  uncertain: 'Who would I love to help?',
  stretched: 'Which promise needs attention first?',
  stuck: 'Which offer would I enjoy making again?',
  ready: 'Who might offer honest feedback?',
};
const labels = {
  wellbeing: 'Wellbeing',
  relationships: 'Relationships',
  money: 'Money',
  career: 'Career',
};
