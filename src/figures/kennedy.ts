import type { Figure } from '../types';
import { doc, debated, spec } from '../claims';

const figure: Figure = {
  id: 'kennedy', order: 3, name: 'John F. Kennedy', role: 'Head of state', period: 'Washington, October 1962',
  tagline: 'Thirteen days at the edge of nuclear war.', art: 'ocean', accent: '#244a72',
  intro: [doc('U-2 photographs show Soviet missile sites being built in Cuba. You learn of them on 16 October.', 'state', 'cfr')],
  meters: [{ id: 'peace', label: 'Distance from war', start: 50 }, { id: 'allies', label: 'Allied confidence', start: 60 }, { id: 'resolve', label: 'Perceived resolve', start: 50 }],
  considerations: [
    { id: 'escalation', label: 'Avoiding a step that cannot be taken back' },
    { id: 'credibility', label: 'American credibility and resolve' },
    { id: 'allies', label: 'Holding the alliance together' },
    { id: 'room', label: 'Leaving the other side a way out' },
    { id: 'security', label: 'Removing the military threat quickly' },
  ],
  start: 'missiles',
  nodes: {
    missiles: {
      type: 'decision', short: 'Missiles found', date: '16-22 October', title: 'Missiles in Cuba. What do you do?',
      situation: [
        doc('Your advisers are divided. The Joint Chiefs favour an air strike followed by invasion. Others urge warnings and diplomacy.', 'state'),
      ],
      whys: ['escalation', 'security', 'credibility', 'allies'],
      options: [
        { id: 'quarantine', label: 'Naval "quarantine" and a public demand for removal', next: 'u2', effects: { peace: 5, allies: 10, resolve: 10 },
          outcome: [doc('On 22 October Kennedy ordered the quarantine and made the crisis public. The Organization of American States backed it.', 'state')] },
        { id: 'strike', label: 'Surprise air strike on the missile sites', next: 'aftermathStrike', effects: { peace: -35, allies: -15, resolve: 10 },
          outcome: [spec('A strike might not have destroyed every missile, and Soviet personnel would very likely have been killed.')] },
        { id: 'diplomacy', label: 'Private diplomacy only', next: 'endDelay', effects: { resolve: -20, allies: -5 },
          outcome: [spec('While talks went on, work on the sites would probably have continued.')] },
      ],
      actual: { option: 'quarantine', why: 'escalation', account: [
        doc('Kennedy chose a middle course. The word "quarantine" avoided the legal implications of a blockade.', 'state'),
        debated('That fear of irreversible escalation weighed most is our reading of the choice.', 'state'),
      ] },
    },
    aftermathStrike: {
      type: 'decision', short: 'After a strike', date: 'October (imagined)', title: 'What if you had struck?',
      situation: [spec('In your version bombs have fallen, some sites may survive, and Moscow has not yet answered.')],
      whys: ['escalation', 'security', 'credibility', 'room'],
      options: [
        { id: 'stop', label: 'Halt and offer urgent talks', next: 'endShaken', effects: { peace: 10 },
          outcome: [spec('A pause might have contained the damage.')] },
        { id: 'invade', label: 'Follow with an invasion', next: 'endWar', effects: { peace: -30 },
          outcome: [spec('Invading troops could have met Soviet forces, with a serious risk of nuclear weapons being used.')] },
      ],
    },
    u2: {
      type: 'decision', short: 'U-2 shot down', date: '27 October', title: 'Your pilot has been shot down',
      situation: [
        doc('Major Rudolf Anderson has been killed when his U-2 was hit by a surface-to-air missile over Cuba. Military leaders urge a strike on the site.', 'cfr'),
      ],
      whys: ['escalation', 'credibility', 'security', 'room'],
      options: [
        { id: 'hold', label: 'Make no strike today; keep the pressure and wait', next: 'letters', effects: { peace: 10, resolve: -5 },
          outcome: [doc('Kennedy made no decision to strike that day, though he approved returning fire if reconnaissance planes were attacked again.', 'cfr')] },
        { id: 'retaliate', label: 'Destroy the missile battery at once', next: 'endWar', effects: { peace: -40, resolve: 10 },
          outcome: [spec('Moscow might have read the reply as the start of an attack.')] },
      ],
      actual: { option: 'hold', why: 'escalation', account: [
        doc('Kennedy held back. It later emerged that local Soviet officers had fired without authorisation from Moscow.', 'cfr'),
      ] },
    },
    letters: {
      type: 'decision', short: 'Two letters', date: '27 October', title: 'Two messages from Moscow',
      situation: [
        doc('On 26 October Khrushchev proposed removing the missiles if the United States pledged not to invade Cuba. On the 27th he also demanded removal of American Jupiter missiles from Turkey, a NATO ally.', 'state'),
      ],
      whys: ['room', 'allies', 'credibility', 'escalation'],
      options: [
        { id: 'secret', label: 'Accept the first offer publicly; promise the Jupiters privately', next: 'endHistory', effects: { peace: 30, allies: 5 },
          outcome: [doc('Robert Kennedy privately told Ambassador Dobrynin the Jupiters would go. On 28 October Khrushchev announced the missiles would be dismantled.', 'state', 'cfr')] },
        { id: 'trade', label: 'Announce an open trade: Turkey for Cuba', next: 'endTrade', effects: { peace: 25, allies: -20, resolve: -10 },
          outcome: [spec('The crisis might have ended as quickly, but allies could have felt their security had been bargained away.')] },
        { id: 'reject', label: 'Reject the Turkey demand entirely', next: 'endWar', effects: { peace: -30, resolve: 10 },
          outcome: [spec('Khrushchev might still have backed down, or the military timetable might have taken over. This branch assumes the worse.')] },
      ],
      actual: { option: 'secret', why: 'room', account: [
        doc('Kennedy answered the first letter and did not take up the second publicly, while the Jupiter assurance was given in private.', 'state'),
        debated('How much the outcome owed to firmness and how much to the hidden concession is still discussed. The concession was kept secret for years.', 'cfr'),
      ] },
    },
    endHistory: { type: 'ending', short: 'Missiles removed', date: '28 October 1962', title: 'The missiles go home', historical: true,
      summary: [doc('The Soviet missiles were withdrawn, and the quarantine ended on 20 November once removal of Soviet bombers was also agreed.', 'state')] },
    endTrade: { type: 'ending', short: 'Open trade', date: 'October 1962 (imagined)', title: 'A deal in daylight', historical: false,
      summary: [spec('War is averted. The argument afterwards is about whether America can be pushed.')] },
    endDelay: { type: 'ending', short: 'Missiles stay', date: 'Late 1962 (imagined)', title: 'The missiles become operational', historical: false,
      summary: [spec('You now negotiate with working missiles close to your coast, from a weaker position.')] },
    endShaken: { type: 'ending', short: 'Shaken truce', date: 'Late 1962 (imagined)', title: 'A truce over ruins', historical: false,
      summary: [spec('Fighting stops, but Soviet casualties leave a grievance that may return elsewhere, perhaps in Berlin.')] },
    endWar: { type: 'ending', short: 'Escalation', date: 'October 1962 (imagined)', title: 'Escalation', historical: false,
      summary: [spec('Each side answers the last blow. How far it goes cannot be known. Nuclear use is a real possibility.')] },
  },
  afterwards: [
    doc('The Jupiters left Turkey in April 1963. A direct hotline was set up between Washington and Moscow, and the crisis spurred steps toward a nuclear test ban.', 'state'),
  ],
  sources: {
    state: { title: 'The Cuban Missile Crisis, October 1962', publisher: 'US Office of the Historian', url: 'https://history.state.gov/milestones/1961-1968/cuban-missile-crisis' },
    cfr: { title: 'Black Saturday: Cuban Missile Crisis, Day Twelve', publisher: 'Council on Foreign Relations', url: 'https://www.cfr.org/articles/black-saturday-threatens-a-calamity-as-president-john-f-kennedy-makes-two-offers-cuban-missile-crisis-day-twelve' },
  },
};
export default figure;
