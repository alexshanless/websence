import { serviceAreaSentence, site } from '../config/site.js';

// Questions phrased the way someone actually types them into a search box or
// asks an assistant, each answered in one self-contained paragraph. An answer
// engine quotes a passage, not a page, so every answer names the business and
// makes sense on its own.
//
// No figures. Every price comes in a proposal, so no answer here may state or
// imply a number. Facts that already live in src/config/site.js are read from
// it, so the FAQ cannot drift from the rest of the site.

const lowerFirst = (text) => text.charAt(0).toLowerCase() + text.slice(1);

// "hosting and maintenance, website management, ... and integrations and
// automation", read from the service groups themselves.
const serviceNames = site.services.map((group) => lowerFirst(group.name));
const serviceList = `${serviceNames.slice(0, -1).join(', ')}, and ${serviceNames.at(-1)}`;

const howToReach = site.phone
  ? `Call ${site.legalName} on ${site.phone}, email ${site.email},`
  : `Email ${site.legalName} at ${site.email}`;

export const faqItems = [
  {
    id: 'what',
    question: 'What does Websence do?',
    answer: `${site.legalName} is a website partner for local businesses in and around Tacoma. We build new websites and improve existing ones, then look after them month to month, so the business owner does not have to. That covers ${serviceList}.`,
  },
  {
    id: 'manage',
    question: 'Do I have to manage my website myself?',
    answer: `No. With ${site.legalName}, ${lowerFirst(site.editing)} Hosting, security, backups, and technical maintenance are handled as part of a monthly agreement, so the website keeps working while you run the business.`,
  },
  {
    id: 'agreement',
    question: 'What is included in a monthly website agreement?',
    answer: `A ${site.legalName} monthly agreement covers the services a business actually uses, chosen from ${serviceList}. ${site.agreement.join(' ')}`,
  },
  {
    id: 'existing',
    question: 'Can you improve the website I already have?',
    answer: `Yes. ${site.legalName} works with businesses that already have a website as well as those that need a new one. That can mean a redesign, a migration, or ongoing improvements to speed, content, and search visibility. It starts with an assessment of the site you have, so the proposal is based on what it actually needs.`,
  },
  {
    id: 'cost',
    question: 'How much does a small business website cost in Tacoma?',
    answer: `At ${site.legalName}, the cost depends on what the business needs: whether it is a new site or an improvement to an existing one, how much the site has to do, and which ongoing services make sense. Getting started is kept affordable, and ongoing support is a monthly agreement built around the services you use, so you do not pay for ones you do not. Every price comes in a written proposal after a short consultation, and nothing is agreed until you have seen it.`,
  },
  {
    id: 'leave',
    question: 'What happens if I want to leave?',
    answer: `Leaving ${site.legalName} is straightforward. ${site.noLockIn}`,
  },
  {
    id: 'area',
    question: 'What areas around Tacoma do you serve?',
    answer: `${site.legalName} is based in ${site.address.locality}, ${site.address.region}, and works with businesses in ${serviceAreaSentence}. Working locally means you deal with people you can meet, not a call center.`,
  },
  {
    id: 'start',
    question: 'How do I get started with a new website?',
    answer: `${howToReach} or send a request through the contact page with a few lines about the business. ${site.legalName} starts with a consultation, looks at your current website if you have one, and then sends a personalized proposal. Nothing is committed until you agree to it.`,
  },
];

export default faqItems;
