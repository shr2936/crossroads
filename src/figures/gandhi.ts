import type { Figure } from '../types';
import { doc, debated, spec } from '../claims';

const figure: Figure = {
  id: 'gandhi', order: 1, name: 'Mahatma Gandhi', role: 'Leader of a mass movement', period: 'India, 1930-31',
  tagline: 'A pinch of salt against an empire.', art: 'salt', accent: '#a34d17',
  intro: [
    doc('In early 1930 the Indian National Congress has declared full independence as its goal and looks to you to decide how civil disobedience will begin.', 'march'),
  ],
  meters: [{ id: 'momentum', label: 'Momentum', start: 50 }, { id: 'discipline', label: 'Nonviolent discipline', start: 60 }, { id: 'leverage', label: 'Leverage over the Raj', start: 30 }],
  considerations: [
    { id: 'unity', label: 'Uniting ordinary people across communities' },
    { id: 'nonviolence', label: 'Keeping the struggle nonviolent' },
    { id: 'openness', label: 'Acting openly and giving the opponent a chance' },
    { id: 'pressure', label: 'Maximum pressure on the government' },
    { id: 'caution', label: 'Protecting the movement from defeat' },
  ],
  start: 'law',
  nodes: {
    law: {
      type: 'decision', short: 'Which law?', date: 'February 1930', title: 'Which law should India break first?',
      situation: [
        doc('The British hold a legal monopoly on salt and tax it. The tax is felt even by the poorest.', 'march'),
        doc('Several colleagues expect something weightier than salt. Vallabhbhai Patel has proposed a land-revenue boycott.', 'march'),
      ],
      whys: ['unity', 'pressure', 'nonviolence', 'caution'],
      options: [
        { id: 'salt', label: 'Break the salt laws', next: 'march', effects: { momentum: 10, discipline: 5 },
          outcome: [doc('Salt gave the campaign a grievance that almost anyone could grasp.', 'march')] },
        { id: 'revenue', label: 'Organise a land-revenue boycott', next: 'revenue', effects: { leverage: 5, momentum: -10 },
          outcome: [spec('Peasants who withhold revenue risk losing land. The campaign might bite hard in some districts and barely register in others and in the towns.')] },
        { id: 'wait', label: 'Wait and negotiate before breaking any law', next: 'endWait', effects: { momentum: -30, leverage: -10 },
          outcome: [spec('Having declared independence as the goal, a pause could have cost Congress the confidence of its younger members.')] },
      ],
      actual: { option: 'salt', why: 'unity', account: [
        doc('Gandhi chose salt: a daily necessity that could unite classes and, he hoped, Hindus and Muslims.', 'march'),
        doc('Nehru later recalled being bewildered that a national struggle could be built around common salt.', 'march'),
      ] },
    },
    revenue: {
      type: 'decision', short: 'Revenue boycott', date: 'Spring 1930 (imagined)', title: 'What if the boycott stayed local?',
      situation: [spec('In your version, officials begin seizing land in the boycott districts, and elsewhere people ask what they can do.')],
      whys: ['unity', 'pressure', 'nonviolence', 'caution'],
      options: [
        { id: 'turn', label: 'Widen the campaign with a march against the salt tax', next: 'march', effects: { momentum: 10 },
          outcome: [spec('The story could plausibly have bent back toward salt a few weeks late.')] },
        { id: 'hold', label: 'Stay with the land-revenue fight', next: 'endLocal', effects: { momentum: -15 },
          outcome: [spec('A disciplined but regional struggle might have won local concessions without becoming a world event.')] },
      ],
    },
    march: {
      type: 'decision', short: 'How to begin', date: '2 March 1930', title: 'How should the defiance begin?',
      situation: [
        doc('You have chosen your ground. The Viceroy, Lord Irwin, can be warned first, or not.', 'letter'),
        debated('Earlier campaigns have shown that crowds can turn violent. You ended the 1920-22 movement after police were killed at Chauri Chaura.', 'march'),
      ],
      whys: ['openness', 'nonviolence', 'pressure', 'unity'],
      options: [
        { id: 'walk', label: 'Warn the Viceroy, then walk to the sea with trained volunteers', next: 'pact', effects: { momentum: 20, discipline: 10, leverage: 15 },
          outcome: [doc('The 24-day march gathered crowds and attention. On 6 April Gandhi broke the salt law at Dandi, and defiance spread across India.', 'march')] },
        { id: 'sudden', label: 'Make salt at once, without warning', next: 'pact', effects: { momentum: -5, leverage: -5 },
          outcome: [spec('An arrest on day one might have denied the campaign its slow build of attention, though others could still have carried it on.')] },
        { id: 'mass', label: 'Call for immediate mass action everywhere', next: 'endViolence', effects: { momentum: 15, discipline: -35 },
          outcome: [spec('Without trained volunteers setting the tone, clashes would have been more likely, and you might have felt bound to call the campaign off.')] },
      ],
      actual: { option: 'walk', why: 'openness', account: [
        doc('On 2 March Gandhi wrote to Irwin, addressing him as "Dear Friend", set out his grievances and said he would break the salt laws if they were not met. Irwin did not meet him.', 'letter', 'march'),
        doc('He set out on 12 March with 78 companions on a walk of about 240 miles to Dandi.', 'march'),
      ] },
    },
    pact: {
      type: 'decision', short: 'Talks with Irwin', date: 'Early 1931', title: 'The Viceroy is ready to talk. Do you pause?',
      situation: [
        doc('Tens of thousands have been jailed. You were arrested in May 1930 and have now been released to talk with Irwin.', 'march'),
        doc('The terms on offer include release of many prisoners, but fall short of what you named as your minimum.', 'pact'),
      ],
      whys: ['openness', 'caution', 'pressure', 'nonviolence'],
      options: [
        { id: 'accept', label: 'Agree a truce and go to the Round Table Conference', next: 'endHistory', effects: { leverage: 10, momentum: -10, discipline: 5 },
          outcome: [doc('The Gandhi-Irwin Pact of 5 March 1931 suspended civil disobedience in return for concessions.', 'pact')] },
        { id: 'refuse', label: 'Refuse anything short of your full demands', next: 'endFight', effects: { momentum: 5, leverage: -10 },
          outcome: [spec('The government would likely have rearrested leaders. Whether the movement could have sustained a second year at full strength is very uncertain.')] },
      ],
      actual: { option: 'accept', why: 'openness', account: [
        doc('Gandhi signed. The terms fell short of his stated minimum, but he was impressed by Irwin\'s sincerity.', 'pact'),
        debated('Whether the pact was a gain in standing or a premature retreat has been argued ever since.', 'pact'),
      ] },
    },
    endHistory: { type: 'ending', short: 'Truce of 1931', date: 'March 1931', title: 'A truce between equals', historical: true,
      summary: [doc('The talks put Gandhi and the Viceroy on something like equal terms, though they brought no immediate major concessions.', 'march')] },
    endFight: { type: 'ending', short: 'No truce', date: '1931 (imagined)', title: 'The struggle goes on without a truce', historical: false,
      summary: [spec('Repression deepens. The movement keeps its demands intact but tires, and the British look for other Indian negotiating partners.')] },
    endViolence: { type: 'ending', short: 'Called off', date: '1930 (imagined)', title: 'The campaign is called off', historical: false,
      summary: [spec('After violent clashes you suspend the campaign. The idea of salt survives, but the moment passes to others with different methods.')] },
    endWait: { type: 'ending', short: 'Long wait', date: '1930 (imagined)', title: 'The year of waiting', historical: false,
      summary: [spec('Talks drift. Independence remains the aim, but the initiative slips to the government and to more impatient voices.')] },
    endLocal: { type: 'ending', short: 'Village struggle', date: '1930 (imagined)', title: 'A struggle of the villages', historical: false,
      summary: [spec('Some districts hold out bravely. The wider world pays limited attention.')] },
  },
  afterwards: [
    doc('Gandhi attended the Second Round Table Conference in late 1931. It did not deliver self-rule, and Congress formally ended the satyagraha in 1934.', 'march'),
    doc('Over 60,000 people were jailed in the Salt Satyagraha. India became independent in 1947.', 'march', 'history'),
  ],
  sources: {
    march: { title: 'Salt March', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Salt_March' },
    letter: { title: 'Second Letter to Lord Irwin (text)', publisher: 'University of British Columbia course files', url: 'https://friedrichs.arts.ubc.ca/files/2019/08/Second-Letter-to-Lord-Irwin.pdf' },
    pact: { title: 'Gandhi-Irwin Pact', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Gandhi%E2%80%93Irwin_Pact' },
    history: { title: 'Gandhi\'s Salt March', publisher: 'HISTORY', url: 'https://www.history.com/articles/gandhi-salt-march-india-british-colonial-rule' },
  },
};
export default figure;
