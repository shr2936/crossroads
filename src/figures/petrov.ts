import type { Figure } from '../types';
import { doc, debated, spec } from '../claims';

const figure: Figure = {
  id: 'petrov', order: 4, name: 'Stanislav Petrov', role: 'Duty officer', period: 'Near Moscow, 1983',
  tagline: 'The screen says attack. Do you believe it?', art: 'radar', accent: '#8c2f39',
  intro: [doc('You are the duty officer at the command centre of the Soviet Oko satellite early-warning system on 26 September 1983.', 'wiki')],
  meters: [{ id: 'calm', label: 'Distance from launch', start: 50 }, { id: 'standing', label: 'Your career', start: 60 }, { id: 'truth', label: 'Truth on record', start: 40 }],
  considerations: [
    { id: 'logic', label: 'Whether the data makes sense' },
    { id: 'protocol', label: 'Duty and procedure' },
    { id: 'catastrophe', label: 'The cost of being wrong' },
    { id: 'self', label: 'Protecting myself' },
    { id: 'candour', label: 'Telling the truth about the system' },
  ],
  start: 'first',
  nodes: {
    first: {
      type: 'decision', short: 'First alarm', date: '26 September, night', title: '"Launch." What do you report?',
      situation: [
        doc('The system reports a missile launched from the United States. The system is new and not yet fully trusted.', 'wiki'),
        doc('You have been told that an American first strike would be all-out.', 'wiki'),
      ],
      whys: ['logic', 'protocol', 'catastrophe', 'self'],
      options: [
        { id: 'false', label: 'Report it as a system malfunction', next: 'more', effects: { calm: 15, standing: -5 },
          outcome: [doc('Petrov told his superiors the system was malfunctioning.', 'history')] },
        { id: 'attack', label: 'Report an attack, as procedure expects', next: 'relayed', effects: { calm: -25, standing: 5 },
          outcome: [spec('Your report would move up a chain with its own checks. It would not by itself launch anything.')] },
        { id: 'wait', label: 'Report nothing until ground radar can check', next: 'more', effects: { standing: -20 },
          outcome: [spec('Silence buys minutes but leaves your superiors blind, and you exposed.')] },
      ],
      actual: { option: 'false', why: 'logic', account: [
        doc('His stated reasons: a real attack would not consist of so few missiles, the system was new, and the alert had cleared its checks suspiciously fast.', 'wiki'),
      ] },
    },
    more: {
      type: 'decision', short: 'More launches', date: 'Minutes later', title: 'Now it shows more launches',
      situation: [
        doc('The system now reports up to five missiles. Ground radar shows nothing to support it.', 'wiki'),
      ],
      whys: ['logic', 'protocol', 'catastrophe', 'self'],
      options: [
        { id: 'stay', label: 'Hold to your judgement: false alarm', next: 'after', effects: { calm: 20 },
          outcome: [doc('No missiles arrived. The false reading was later traced to sunlight on high clouds seen by the satellites.', 'wiki', 'history')] },
        { id: 'change', label: 'Change your report: it may be real', next: 'relayed', effects: { calm: -30 },
          outcome: [spec('A reversal might have carried more weight upward than a first report.')] },
        { id: 'unsure', label: 'Say you cannot tell, and pass it up', next: 'relayed', effects: { calm: -10, standing: -5 },
          outcome: [spec('Honest doubt hands the problem to people with less time and less knowledge of this system.')] },
      ],
      actual: { option: 'stay', why: 'logic', account: [
        doc('He kept to his assessment. In 2013 he said he had never been certain the alarm was false.', 'wiki'),
      ] },
    },
    relayed: {
      type: 'decision', short: 'Up the chain', date: 'Minutes later (imagined)', title: 'What if the warning went up?',
      situation: [spec('In your version senior commanders are now weighing a warning that no radar has confirmed.')],
      whys: ['logic', 'protocol', 'catastrophe', 'candour'],
      options: [
        { id: 'press', label: 'Call back and stress the lack of radar confirmation', next: 'endChecked', effects: { calm: 15, truth: 10 },
          outcome: [spec('Other checks would very plausibly have exposed the error.')] },
        { id: 'follow', label: 'Say nothing further; it is above your rank', next: 'endAlert', effects: { calm: -20 },
          outcome: [spec('Much would rest on others waiting for confirmation before acting.')] },
      ],
    },
    after: {
      type: 'decision', short: 'Aftermath', date: 'Days later', title: 'The inquiry. And then what?',
      situation: [
        doc('Your judgement is at first praised. Your war diary, however, is incomplete, and the failure reflects badly on those who built the system.', 'wiki'),
      ],
      whys: ['protocol', 'candour', 'self', 'catastrophe'],
      options: [
        { id: 'silent', label: 'Accept the outcome and keep quiet about a secret system', next: 'endHistory', effects: { standing: -10 },
          outcome: [doc('He was reprimanded over the diary, moved to a less sensitive post and took early retirement. The incident became public only in 1998.', 'wiki')] },
        { id: 'complain', label: 'Press through official channels for the flaws to be faced', next: 'endOfficial', effects: { truth: 20, standing: -20 },
          outcome: [spec('A persistent complaint might have sped a fix, or simply ended your career sooner.')] },
        { id: 'leak', label: 'Tell a foreign journalist', next: 'endLeak', effects: { truth: 30, standing: -40 },
          outcome: [spec('You would expect very serious charges.')] },
      ],
      actual: { option: 'silent', why: 'protocol', account: [
        doc('Petrov said he was neither rewarded nor punished for the decision itself, because a reward would have embarrassed those responsible.', 'wiki'),
        debated('That duty kept him silent is our reading: the matter was a state secret.', 'wiki'),
      ] },
    },
    endHistory: { type: 'ending', short: 'Silence', date: '1983-1998', title: 'The night nobody heard about', historical: true,
      summary: [
        doc('No strike was launched. Years later Petrov said: "I was simply doing my job."', 'wiki'),
        debated('How close this came to nuclear war is disputed: others sat above him in the chain, but the Soviet system was on edge.', 'wiki'),
      ] },
    endChecked: { type: 'ending', short: 'Caught in time', date: '1983 (imagined)', title: 'Caught further up', historical: false,
      summary: [spec('Commanders find no confirmation and stand down.')] },
    endAlert: { type: 'ending', short: 'On the brink', date: '1983 (imagined)', title: 'The brink', historical: false,
      summary: [spec('Forces go to high alert. Restraint elsewhere is the likeliest way out, but it is no longer assured.')] },
    endOfficial: { type: 'ending', short: 'Complaint', date: '1980s (imagined)', title: 'The difficult officer', historical: false,
      summary: [spec('Your report sits in a classified file. Perhaps an engineer reads it.')] },
    endLeak: { type: 'ending', short: 'Leak', date: '1983 (imagined)', title: 'The story breaks early', historical: false,
      summary: [spec('The world learns of the failure at a tense moment, and you pay with your liberty.')] },
  },
  afterwards: [
    doc('After his former commander\'s memoirs made the story public in 1998, Petrov received several international awards. He died in May 2017.', 'wiki'),
  ],
  sources: {
    wiki: { title: 'Stanislav Petrov', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Stanislav_Petrov' },
    history: { title: 'The nuclear attack warning that nearly started war', publisher: 'HISTORY', url: 'https://www.history.com/articles/nuclear-attack-warning-cold-war-petrov' },
  },
};
export default figure;
