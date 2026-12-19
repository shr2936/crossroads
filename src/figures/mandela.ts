import type { Figure } from '../types';
import { doc, debated, spec } from '../claims';

const figure: Figure = {
  id: 'mandela', order: 2, name: 'Nelson Mandela', role: 'Accused, prisoner, negotiator', period: 'South Africa, 1964-85',
  tagline: 'What is freedom worth, and on whose terms?', art: 'cell', accent: '#24604f',
  intro: [
    doc('Under apartheid the African National Congress is banned. In 1963-64 you stand trial with others in the Rivonia Trial, and the death penalty is possible.', 'speech'),
  ],
  meters: [{ id: 'integrity', label: 'Moral standing', start: 60 }, { id: 'safety', label: 'Personal safety', start: 30 }, { id: 'movement', label: 'Movement strength', start: 45 }],
  considerations: [
    { id: 'principle', label: 'Staying true to principle' },
    { id: 'audience', label: 'Speaking to the people and the world' },
    { id: 'survival', label: 'Survival, mine and my comrades\'' },
    { id: 'unity', label: 'Loyalty to the movement' },
    { id: 'peace', label: 'Opening a way out of bloodshed' },
  ],
  start: 'court',
  nodes: {
    court: {
      type: 'decision', short: 'In the dock', date: 'April 1964', title: 'How will you answer the court?',
      situation: [
        doc('The defence case is about to open. As a witness you could be cross-examined. A statement from the dock cannot be, though it carries less weight as evidence.', 'speech'),
      ],
      whys: ['audience', 'principle', 'survival', 'unity'],
      options: [
        { id: 'dock', label: 'Make a political statement from the dock', next: 'closing', effects: { integrity: 10, movement: 10, safety: -5 },
          outcome: [doc('On 20 April 1964 Mandela spoke for about three hours, explaining why he and others had turned to armed resistance.', 'speech')] },
        { id: 'testify', label: 'Testify under oath and answer the prosecutor', next: 'closing', effects: { safety: -5, movement: -5 },
          outcome: [spec('Cross-examination might have pressed for names and details, forcing a choice between silence and harming others.')] },
        { id: 'deny', label: 'Offer a narrow legal defence and say little', next: 'endQuiet', effects: { safety: 10, movement: -20, integrity: -10 },
          outcome: [spec('A cautious defence might have changed little about the verdict while leaving the world without your account.')] },
      ],
      actual: { option: 'dock', why: 'audience', account: [
        doc('The defendants decided Mandela would make a statement from the dock instead of testifying.', 'speech'),
        debated('He used the courtroom to put apartheid itself on trial before a wider audience.', 'speech'),
      ] },
    },
    closing: {
      type: 'decision', short: 'Last words', date: 'April 1964', title: 'Do you keep the last line?',
      situation: [
        doc('Your draft ends by saying that your ideal is one you are prepared to die for. Your lawyers urge you to leave it out, fearing it will provoke a death sentence.', 'speech'),
      ],
      whys: ['principle', 'survival', 'audience', 'unity'],
      options: [
        { id: 'keep', label: 'Keep it', next: 'offer', effects: { integrity: 15, movement: 10, safety: -10 },
          outcome: [doc('He kept it: "if needs be, it is an ideal for which I am prepared to die." On 12 June 1964 he was sentenced to life imprisonment, not death.', 'speech', 'un')] },
        { id: 'cut', label: 'Take your lawyers\' advice and cut it', next: 'offer', effects: { safety: 5, movement: -5 },
          outcome: [spec('The sentence might well have been the same, but the speech would have lost its most remembered words.')] },
        { id: 'plead', label: 'Replace it with a plea for mercy', next: 'endQuiet', effects: { safety: 10, integrity: -30, movement: -20 },
          outcome: [spec('A plea could have been read as retreat by supporters. It is offered here as a contrast, not as something Mandela is known to have weighed.')] },
      ],
      actual: { option: 'keep', why: 'principle', account: [doc('Mandela refused to drop the ending.', 'speech')] },
    },
    offer: {
      type: 'decision', short: 'Botha\'s offer', date: 'February 1985', title: 'Freedom, on one condition',
      situation: [
        doc('You have been in prison for over twenty years. President P. W. Botha offers release if you reject violence as a political weapon.', 'offer'),
        doc('The ANC is still banned and others remain jailed or in exile.', 'statement'),
      ],
      whys: ['principle', 'unity', 'survival', 'peace'],
      options: [
        { id: 'refuse', label: 'Refuse, and state your own conditions publicly', next: 'talks', effects: { integrity: 15, movement: 15 },
          outcome: [doc('On 10 February 1985 his daughter Zindzi read his reply to a crowd in Soweto. It included the words "Only free men can negotiate."', 'statement')] },
        { id: 'accept', label: 'Accept and leave prison', next: 'free', effects: { safety: 25, integrity: -20, movement: -10 },
          outcome: [spec('You would be home, but bound by a promise the government had not made in return.')] },
        { id: 'quiet', label: 'Say nothing publicly and bargain in private', next: 'talks', effects: { movement: -10 },
          outcome: [spec('Silence might have let others define what you were discussing, feeding suspicion of a private deal.')] },
      ],
      actual: { option: 'refuse', why: 'unity', account: [
        doc('His statement said "I am not a violent man," and called on Botha to renounce violence, dismantle apartheid and unban the ANC.', 'statement'),
        doc('It also said he could not sell the birthright of the people to be free.', 'statement'),
      ] },
    },
    free: {
      type: 'decision', short: 'Outside, bound', date: '1985 (imagined)', title: 'What if you had walked out?',
      situation: [spec('In your version you are free but have given an undertaking, while the townships are in revolt.')],
      whys: ['principle', 'unity', 'survival', 'peace'],
      options: [
        { id: 'break', label: 'Withdraw the undertaking and rejoin the struggle', next: 'endRearrest', effects: { integrity: 5, safety: -30 },
          outcome: [spec('Rearrest would be likely.')] },
        { id: 'honour', label: 'Honour it and work only as a peaceful mediator', next: 'endSidelined', effects: { movement: -20 },
          outcome: [spec('Some would welcome a mediator. Many comrades might no longer see you as speaking for them.')] },
      ],
    },
    talks: {
      type: 'decision', short: 'Secret talks', date: 'Late 1985', title: 'A door opens. Do you go through alone?',
      situation: [
        doc('You are now held apart from your fellow prisoners, and the Minister of Justice, Kobie Coetsee, has shown interest in talking.', 'talks', 'coetsee'),
        debated('You suspect that if you consult your colleagues first, they may say no.', 'talks'),
      ],
      whys: ['peace', 'unity', 'principle', 'survival'],
      options: [
        { id: 'begin', label: 'Begin exploratory talks on your own responsibility', next: 'endHistory', effects: { movement: 5, safety: 5 },
          outcome: [doc('The contact grew into years of secret meetings that helped prepare the way for negotiations.', 'talks', 'coetsee')] },
        { id: 'consult', label: 'Refuse to speak until the whole leadership agrees', next: 'endStall', effects: { integrity: 5, movement: -5 },
          outcome: [spec('Agreement across prison walls and exile could have taken a long time, and the opening might have closed.')] },
        { id: 'reject', label: 'No talks while apartheid stands', next: 'endStall', effects: { integrity: 5, movement: -10 },
          outcome: [spec('A clear line, at the risk of a longer and bloodier conflict.')] },
      ],
      actual: { option: 'begin', why: 'peace', account: [
        doc('Mandela did not at first tell even his closest prison colleagues about the discussions.', 'talks'),
        debated('Accounts differ on when the first talks took place, late 1985 or 1986.', 'talks', 'coetsee'),
      ] },
    },
    endHistory: { type: 'ending', short: 'Road to talks', date: '1985-1990', title: 'From a cell toward the negotiating table', historical: true,
      summary: [doc('Secret contacts continued while Mandela was still a prisoner, ahead of open negotiations after 1990.', 'talks')] },
    endStall: { type: 'ending', short: 'Door closes', date: 'Late 1980s (imagined)', title: 'The door closes', historical: false,
      summary: [spec('Talks come later, through other people, after more years of conflict.')] },
    endRearrest: { type: 'ending', short: 'Rearrested', date: '1985 (imagined)', title: 'Back behind bars', historical: false,
      summary: [spec('You return to prison, your standing damaged by the signature but partly repaired by breaking with it.')] },
    endSidelined: { type: 'ending', short: 'Sidelined', date: 'Late 1980s (imagined)', title: 'A respected voice, to one side', historical: false,
      summary: [spec('Others lead. Your name carries less of the movement\'s hope.')] },
    endQuiet: { type: 'ending', short: 'Unheard', date: '1964 (imagined)', title: 'The quiet prisoner', historical: false,
      summary: [spec('The trial ends with far less said. Your imprisonment is remembered, but not as a statement of purpose.')] },
  },
  afterwards: [
    doc('Mandela was released in February 1990, negotiated the end of white minority rule, and became President in 1994.', 'negotiations', 'un'),
  ],
  sources: {
    speech: { title: 'I Am Prepared to Die', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/I_Am_Prepared_to_Die' },
    un: { title: 'Court statement, 1964', publisher: 'United Nations', url: 'https://static.un.org/en/events/mandeladay/court_statement_1964.shtml' },
    offer: { title: 'P W Botha offers Mandela conditional release', publisher: 'South African History Online', url: 'https://sahistory.org.za/dated-event/president-p-w-botha-offers-nelson-mandela-conditional-release-prison' },
    statement: { title: 'I am not prepared to sell the birthright of the people to be free', publisher: 'South African History Online', url: 'https://sahistory.org.za/archive/i-am-not-prepared-sell-birthright-people-be-free' },
    talks: { title: 'Exploring the feasibility of negotiation', publisher: 'South African History Online', url: 'https://sahistory.org.za/archive/chapter-3-exploring-feasibility-negotiation' },
    coetsee: { title: 'Interview with Kobie Coetsee', publisher: 'PBS Frontline', url: 'https://www.pbs.org/wgbh/pages/frontline/shows/mandela/interviews/coetsee.html' },
    negotiations: { title: 'The armed struggle and anti-apartheid struggle, 1984-1990', publisher: 'South African History Online', url: 'https://sahistory.org.za/zu/article/armed-struggle-anti-apartheid-struggle-accelerates-1984-1990' },
  },
};
export default figure;
