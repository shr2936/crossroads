import type { Figure } from '../types';
import { doc, debated, spec } from '../claims';

const figure: Figure = {
  id: 'owens', order: 6, name: 'Jesse Owens', role: 'Athlete', period: 'USA and Berlin, 1935-36',
  tagline: 'Run in Hitler\'s stadium, or stay home?', art: 'track', accent: '#80560c',
  intro: [doc('Born in Oakville, Alabama, and now a star sprinter and jumper at Ohio State, you face a fierce American argument over whether to attend the 1936 Olympics in Nazi Germany.', 'bio', 'boycott')],
  meters: [{ id: 'glory', label: 'Sporting achievement', start: 40 }, { id: 'voice', label: 'Moral voice', start: 45 }, { id: 'security', label: 'Family security', start: 25 }],
  considerations: [
    { id: 'compete', label: 'The chance to prove myself' },
    { id: 'solidarity', label: 'Standing with people facing discrimination' },
    { id: 'advice', label: 'Trusting my coaches and those around me' },
    { id: 'family', label: 'Providing for my family' },
    { id: 'fairness', label: 'Fairness to teammates' },
  ],
  start: 'boycott',
  nodes: {
    boycott: {
      type: 'decision', short: 'Boycott?', date: 'Late 1935', title: 'Should Americans go to Berlin?',
      situation: [
        doc('Nazi Germany is breaking Olympic rules against discrimination. The president of the Amateur Athletic Union wants a boycott. Avery Brundage insists sport and politics are separate.', 'boycott'),
        doc('Black Americans also face segregation and discrimination at home.', 'voices'),
      ],
      whys: ['compete', 'solidarity', 'advice', 'family'],
      options: [
        { id: 'go', label: 'Compete', next: 'relay', effects: { glory: 25 },
          outcome: [doc('The boycott movement failed, and Owens went to Berlin. He won the 100 m, long jump and 200 m between 3 and 5 August.', 'bio', 'boycott')] },
        { id: 'stay', label: 'Refuse to go', next: 'home', effects: { voice: 25, glory: -30 },
          outcome: [spec('A leading athlete staying home might have strengthened the boycott, though the team would probably still have gone.')] },
      ],
      actual: { option: 'go', why: 'advice', account: [
        doc('Owens at first spoke in support of withdrawing if minorities in Germany were being discriminated against, but he competed.', 'bio'),
        debated('His Ohio State coach, Larry Snyder, is reported to have urged him to go.', 'coach'),
      ] },
    },
    home: {
      type: 'decision', short: 'Stayed home', date: '1936 (imagined)', title: 'What if you had stayed?',
      situation: [spec('In your version the team is about to sail without you, and reporters ask why.')],
      whys: ['solidarity', 'compete', 'family', 'advice'],
      options: [
        { id: 'speak', label: 'Speak about discrimination in Germany and at home', next: 'endSpeak', effects: { voice: 15 },
          outcome: [spec('Some would listen. Officials would likely be hostile.')] },
        { id: 'quiet', label: 'Stay quiet and train for the next Games', next: 'endQuiet', effects: { voice: -10 },
          outcome: [spec('The next Games would not come in time: war was on the way.')] },
      ],
    },
    relay: {
      type: 'decision', short: 'The relay', date: '9 August 1936', title: 'Two teammates are dropped',
      situation: [
        doc('Coaches are replacing Marty Glickman and Sam Stoller, both Jewish, in the sprint relay with you and Ralph Metcalfe.', 'bio', 'relay'),
        debated('The stated reason is to field the fastest team. Others suspect a wish not to offend the hosts.', 'relay'),
      ],
      whys: ['fairness', 'advice', 'compete', 'solidarity'],
      options: [
        { id: 'run', label: 'Speak up for them, then run as ordered', next: 'tour', effects: { glory: 10, voice: 5 },
          outcome: [doc('The relay team, with Owens, won on 9 August: his fourth gold.', 'bio')] },
        { id: 'accept', label: 'Say nothing and run', next: 'tour', effects: { glory: 10, voice: -5 },
          outcome: [spec('The result would have been the same. The memory of the day might not.')] },
        { id: 'decline', label: 'Refuse to run in their place', next: 'tour', effects: { voice: 20, glory: -10, security: -5 },
          outcome: [spec('Another runner would probably have been used. A public refusal might have brought discipline and drawn attention to the exclusion.')] },
      ],
      actual: { option: 'run', why: 'advice', account: [
        debated('Accounts say Owens spoke up for Glickman and Stoller, but the coaches\' decision stood and he ran.', 'relay'),
      ] },
    },
    tour: {
      type: 'decision', short: 'The tour', date: 'August 1936', title: 'More exhibitions, or home?',
      situation: [
        doc('Officials have arranged a tour of European exhibition meets. As an amateur you cannot profit from your fame.', 'bio'),
      ],
      whys: ['family', 'advice', 'compete', 'fairness'],
      options: [
        { id: 'leave', label: 'Leave the tour and take your chances at home', next: 'endHistory', effects: { security: 15, glory: -20 },
          outcome: [doc('Owens refused to continue, and Brundage had him suspended from amateur competition.', 'bio')] },
        { id: 'finish', label: 'Finish the tour and keep your amateur status', next: 'endAmateur', effects: { glory: 10, security: -10 },
          outcome: [spec('You would keep competing, with no income from it.')] },
      ],
      actual: { option: 'leave', why: 'family', account: [
        doc('He left the tour. It ended his amateur career.', 'bio'),
        debated('Money and exhaustion are the reasons usually given.', 'bio'),
      ] },
    },
    endHistory: { type: 'ending', short: 'Home from Berlin', date: '1936', title: 'Four golds, and then home', historical: true,
      summary: [
        doc('Owens later raced, including against horses, for money, saying "you can\'t eat four gold medals."', 'bio'),
        doc('He also said it was not Hitler who snubbed him but President Roosevelt, who sent no telegram.', 'snub'),
      ] },
    endAmateur: { type: 'ending', short: 'Amateur', date: '1937 (imagined)', title: 'Still an amateur', historical: false,
      summary: [spec('More races and more records perhaps, and a harder time paying the bills.')] },
    endSpeak: { type: 'ending', short: 'A stand', date: '1936 (imagined)', title: 'The athlete who would not go', historical: false,
      summary: [spec('No medals. You are remembered for a stand on principle.')] },
    endQuiet: { type: 'ending', short: 'Lost chance', date: '1940 (imagined)', title: 'The Games that never came', historical: false,
      summary: [spec('War cancels your next chance, and your college records are what remain.')] },
  },
  afterwards: [doc('Owens received the Presidential Medal of Freedom in 1976 and died in Tucson in 1980.', 'bio')],
  sources: {
    bio: { title: 'Jesse Owens', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Jesse_Owens' },
    boycott: { title: 'The Movement to Boycott the Berlin Olympics of 1936', publisher: 'US Holocaust Memorial Museum', url: 'https://encyclopedia.ushmm.org/content/en/article/the-movement-to-boycott-the-berlin-olympics-of-1936' },
    voices: { title: 'The 1936 Berlin Olympics and the controversy of US participation', publisher: 'US National Park Service', url: 'https://www.nps.gov/hofr/blogs/the-1936-berlin-olympics-and-the-controversy-of-u-s-participation.htm' },
    coach: { title: 'The Olympic boycott movement that failed', publisher: 'Greenwich Time (PressReader)', url: 'https://www.pressreader.com/usa/greenwich-time-sunday/20211128/281857236810437' },
    relay: { title: 'The two Jewish American athletes excluded from the 1936 Olympics', publisher: 'Aish', url: 'https://aish.com/the-two-jewish-american-athletes-excluded-from-1936-berlin-olympics' },
    snub: { title: 'Jesse Owens and Hitler at the 1936 Olympics', publisher: 'HISTORY', url: 'https://www.history.com/articles/jesse-owens-adolf-hitler-1936-olympics' },
  },
};
export default figure;
