import type { Figure } from '../types';
import { doc, debated, spec } from '../claims';

const figure: Figure = {
  id: 'khanna', order: 5, name: 'Justice H. R. Khanna', role: 'Supreme Court judge', period: 'India, 1976-77',
  tagline: 'Can a person be detained with no court to ask why?', art: 'court', accent: '#51427e',
  intro: [doc('A national Emergency has been in force since June 1975 and many people are detained without trial. Five judges of the Supreme Court, you among them, hear ADM Jabalpur v. Shivkant Shukla.', 'case')],
  meters: [{ id: 'liberty', label: 'Protection of liberty', start: 35 }, { id: 'office', label: 'Your career', start: 70 }, { id: 'trust', label: 'Trust in the court', start: 45 }],
  considerations: [
    { id: 'conscience', label: 'Liberty and conscience' },
    { id: 'text', label: 'The constitutional text and emergency powers' },
    { id: 'institution', label: 'Protecting the court as an institution' },
    { id: 'career', label: 'My own position and influence' },
    { id: 'service', label: 'Continuing public service' },
  ],
  start: 'ruling',
  nodes: {
    ruling: {
      type: 'decision', short: 'Habeas corpus', date: 'April 1976', title: 'Can a detainee still come to court?',
      situation: [
        doc('A Presidential Order has suspended the right to move courts to enforce certain fundamental rights, including Article 21 on life and liberty.', 'case'),
        doc('The government argues that detainees therefore cannot seek habeas corpus. Several High Courts had allowed them to.', 'case'),
      ],
      whys: ['conscience', 'text', 'institution', 'career'],
      options: [
        { id: 'majority', label: 'Uphold the government: the petitions cannot be heard', next: 'endConform', effects: { liberty: -20, office: 20, trust: -15 },
          outcome: [spec('You would have joined the other four, making the court unanimous.')] },
        { id: 'dissent', label: 'Dissent: liberty does not depend on Article 21 alone', next: 'superseded', effects: { liberty: 25, office: -25, trust: 20 },
          outcome: [doc('On 28 April 1976 the court ruled 4-1 for the government. Khanna was the lone dissenter.', 'case')] },
        { id: 'narrow', label: 'Join the result but carve out cases of bad faith', next: 'superseded', effects: { liberty: 5, office: 5 },
          outcome: [spec('A narrow exception might have helped a few detainees while leaving the main principle undefended.')] },
      ],
      actual: { option: 'dissent', why: 'conscience', account: [
        doc('He wrote that "detention without trial is an anathema to all those who love personal liberty."', 'bio'),
        doc('He held that Article 21 is not the sole source of the right to life and liberty.', 'case'),
        doc('He had told his sister that he had prepared a judgment that would cost him the post of Chief Justice.', 'bio'),
      ] },
    },
    superseded: {
      type: 'decision', short: 'Passed over', date: 'January 1977', title: 'A junior colleague is made Chief Justice',
      situation: [doc('You were next in line by seniority. The government has appointed M. H. Beg, who is junior to you.', 'bio')],
      whys: ['conscience', 'institution', 'career', 'service'],
      options: [
        { id: 'resign', label: 'Resign', next: 'next', effects: { office: -30, trust: 10 },
          outcome: [doc('He resigned at once, with effect from March 1977.', 'bio')] },
        { id: 'stay', label: 'Stay and keep deciding cases', next: 'endStay', effects: { liberty: 5, trust: -5 },
          outcome: [spec('You would remain a voice for liberty on the bench, serving under a junior.')] },
      ],
      actual: { option: 'resign', why: 'conscience', account: [
        doc('He resigned the same day he was superseded.', 'bio'),
        debated('We read this as a refusal to accept that a judgment should be punished. The weighting is our interpretation.', 'bio'),
      ] },
    },
    next: {
      type: 'decision', short: 'After the bench', date: '1977', title: 'The Emergency is over. What now?',
      situation: [
        doc('You have left the court. A new government has taken office and you may chair the Law Commission.', 'bio'),
      ],
      whys: ['service', 'conscience', 'institution', 'career'],
      options: [
        { id: 'commission', label: 'Chair the Law Commission without pay', next: 'endHistory', effects: { trust: 10, liberty: 5 },
          outcome: [doc('He chaired the Law Commission from 1977 to 1979 and took no salary.', 'bio')] },
        { id: 'practice', label: 'Return to private life and legal practice', next: 'endPrivate', effects: { office: 5 },
          outcome: [spec('A quieter life, with less direct influence on law reform.')] },
        { id: 'politics', label: 'Stand for Parliament', next: 'endPolitics', effects: { trust: -10 },
          outcome: [spec('Some might have said the dissent had been political all along.')] },
      ],
      actual: { option: 'commission', why: 'service', account: [
        doc('He accepted the chairmanship.', 'bio'),
        debated('His reasons here are our interpretation of that choice.', 'bio'),
      ] },
    },
    endHistory: { type: 'ending', short: 'Law Commission', date: '1977-2017', title: 'The dissent outlives the office', historical: true,
      summary: [doc('In 2017 a nine-judge bench in Puttaswamy v. Union of India overruled ADM Jabalpur, embracing the view he had taken alone.', 'privacy')] },
    endConform: { type: 'ending', short: 'Unanimous court', date: '1976-77 (imagined)', title: 'A unanimous court', historical: false,
      summary: [spec('You might well have become Chief Justice. Later judges would have had no dissent from that bench to return to.')] },
    endStay: { type: 'ending', short: 'Stayed on', date: '1977-78 (imagined)', title: 'The judge who stayed', historical: false,
      summary: [spec('You serve out your term, deciding cases carefully. The protest is less visible.')] },
    endPrivate: { type: 'ending', short: 'Private life', date: '1977 (imagined)', title: 'A private life', historical: false,
      summary: [spec('Your dissent speaks for itself from the law reports.')] },
    endPolitics: { type: 'ending', short: 'Politics', date: '1977 (imagined)', title: 'The campaigner', historical: false,
      summary: [spec('You trade the authority of a judge for that of a politician.')] },
  },
  afterwards: [
    doc('Khanna briefly served as Law Minister in 1979, was the opposition candidate for President in 1982, received the Padma Vibhushan in 1999 and died in 2008.', 'bio'),
    doc('The New York Times wrote at the time of the judgment that someone would "surely erect a monument" to him.', 'bio'),
  ],
  sources: {
    case: { title: 'ADM Jabalpur v. Shivkant Shukla', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/ADM_Jabalpur_v._Shivkant_Shukla' },
    bio: { title: 'Hans Raj Khanna', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Hans_Raj_Khanna' },
    privacy: { title: 'Supreme Court privacy judgment overrules ADM Jabalpur', publisher: 'The Quint', url: 'https://www.thequint.com/news/india/privacy-supreme-court-overruled-adm-jabalpur' },
  },
};
export default figure;
