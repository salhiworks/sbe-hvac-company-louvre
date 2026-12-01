// The words, photos and choices the owner edits in the dashboard
// (/admin/ → Website). Every field has a default, so the website is complete
// before anything is edited — and every default is true of any heating,
// ventilation and air-conditioning contractor: no business name, no town, no
// registration, no claim (the demo's Temperate-and-Leicester words are in
// demo.ts). Gas and refrigerant registrations, scheme memberships and
// certifications are the owner's own facts: they add them here (Regulated
// work, Footer) — CUSTOMIZE.md says how. Bounded on purpose: the owner
// changes content, never the layout. Field ids are permanent.
import { defineSiteContent } from '@profitstudio/service-business-engine';
import { ACCENTS, DEFAULT_ACCENT } from './palette';

export const siteContent = defineSiteContent({
  sections: [
    {
      id: 'brand',
      label: 'Brand',
      description: 'Your logo and the accent colour of buttons, links and the open slat of the grille. The business name, phone and email are in Settings.',
      fields: [
        { id: 'brand.logo', type: 'image', label: 'Logo', default: null, aspect: 'wide, transparent background', help: 'Optional. A wide PNG or WebP on a transparent background, at least 400 px wide. Without one, the business name is set as the wordmark.' },
        { id: 'brand.accent', type: 'color', label: 'Accent colour', default: DEFAULT_ACCENT, options: [...ACCENTS], help: 'Buttons, links and the open slat. Every choice keeps text readable.' },
        { id: 'brand.descriptor', type: 'text', label: 'What you do, in a few words', default: 'Heating & air', maxLength: 40, required: true, help: 'Shown beside your name in the header.' },
      ],
    },
    {
      id: 'home',
      label: 'Home page — top',
      fields: [
        { id: 'home.eyebrow', type: 'text', label: 'Line above the headline', default: 'Heating · Heat pumps · Air conditioning · Ventilation', maxLength: 70, help: 'For example your trades and your town.' },
        { id: 'home.headline', type: 'text', label: 'Headline', default: 'The right air, *every season.*', maxLength: 60, required: true, help: 'Put a word or two between *asterisks* to warm them in the ember colour.' },
        { id: 'home.intro', type: 'longText', label: 'Introduction', default: 'Boilers and heating, air source heat pumps, air conditioning and ventilation — designed around your home, explained in plain words, quoted after a proper look.', maxLength: 300 },
        { id: 'home.heroImage', type: 'image', label: 'Main photo', default: null, aspect: '4:5', help: 'Upright, at least 1200 px wide: your own work. Without one, the bundled demonstration photograph is shown.' },
        { id: 'home.primaryCta', type: 'text', label: 'Main button', default: 'Request a quote', maxLength: 30, required: true, help: 'Opens the request form.' },
        { id: 'home.secondaryLabel', type: 'text', label: 'Second link', default: 'Open the grille', maxLength: 30 },
        { id: 'home.secondaryLink', type: 'link', label: 'Second link goes to', default: '#the-grille', allow: ['path', 'anchor'] },
      ],
    },
    {
      id: 'safety',
      label: 'Gas and carbon monoxide notice',
      description: 'The “not an emergency line” notice on the home page, the contact page and the request form. Check the numbers for your country before you publish.',
      fields: [
        { id: 'safety.title', type: 'text', label: 'Title', default: 'Smell gas? Carbon monoxide alarm sounding?', maxLength: 80, required: true },
        { id: 'safety.intro', type: 'longText', label: 'Introduction', default: 'Do not use this website — it is read when we are next at a desk, not the moment you send. Act now, then call the gas emergency line for your area or the emergency services.', maxLength: 300 },
        {
          id: 'safety.items',
          type: 'list',
          label: 'What to do',
          itemLabel: 'Step',
          maxItems: 4,
          fields: [
            { id: 'title', type: 'text', label: 'Step', default: '', maxLength: 60, required: true },
            { id: 'body', type: 'longText', label: 'Explanation', default: '', maxLength: 300 },
          ],
          default: [
            { title: 'Let air in', body: 'Open doors and windows. Don’t use flames, smoke, or switch lights and appliances on or off.' },
            { title: 'Turn off the gas', body: 'If it is safe and you know where it is, turn the gas off at the meter. Stop using any appliance you suspect.' },
            { title: 'Get outside and call', body: 'From outside, call the gas emergency line for your area. LPG: call your supplier. Oil smell or fumes: leave and call for help.' },
            { title: 'Anyone unwell', body: 'Headaches, dizziness, sickness or drowsiness near an appliance can mean carbon monoxide: get into fresh air and call the emergency services.' },
          ],
        },
      ],
    },
    {
      id: 'grille',
      label: 'The grille (services on the home page)',
      description: 'The louvred grille on the home page: one slat per service, in the order of Services. Opening a slat shows what the work includes. The services themselves are edited under Services.',
      fields: [
        { id: 'grille.title', type: 'text', label: 'Title', default: 'Six ways we move heat and air.', maxLength: 60 },
        { id: 'grille.intro', type: 'longText', label: 'Introduction', default: 'Open a slat to see what the work includes and how it is quoted.', maxLength: 200 },
      ],
    },
    {
      id: 'survey',
      label: 'What we ask before quoting',
      description: 'The survey sheet on the home page: what a heating and air contractor needs to know before replying. The request form asks these things.',
      fields: [
        { id: 'survey.title', type: 'text', label: 'Title', default: 'What we ask before we quote — and why.', maxLength: 60 },
        { id: 'survey.intro', type: 'longText', label: 'Introduction', default: 'A heating or cooling quote depends on things you can tell us in a few minutes. The form asks for them — and never for when your home is empty, alarm codes or bank details.', maxLength: 300 },
        {
          id: 'survey.items',
          type: 'list',
          label: 'Lines on the survey sheet',
          itemLabel: 'Line',
          maxItems: 6,
          fields: [
            { id: 'label', type: 'text', label: 'What we ask', default: '', maxLength: 40, required: true },
            { id: 'body', type: 'longText', label: 'Why it matters', default: '', maxLength: 200 },
          ],
          default: [
            { label: 'The work', body: 'A boiler, a heat pump, cooling, ventilation, a service or a fault — each is surveyed and priced differently.' },
            { label: 'What heats or cools it now', body: 'Gas, oil, LPG or electric; a combi or a cylinder; radiators or underfloor.' },
            { label: 'The home', body: 'Its type, rough age and size, and the insulation you know about — they set how much heat it needs.' },
            { label: 'Space outside and in', body: 'Where an outdoor unit or a hot water cylinder could go, and whether anyone else must agree.' },
            { label: 'When it would suit', body: 'A preference to plan around — not a booking.' },
          ],
        },
      ],
    },
    {
      id: 'homeSections',
      label: 'Home page — sections',
      fields: [
        { id: 'home.workTitle', type: 'text', label: 'Projects: title', default: 'Recent work', maxLength: 60 },
        { id: 'home.workIntro', type: 'longText', label: 'Projects: introduction', default: 'Heat pumps, radiators, controls and cooling.', maxLength: 300 },
        { id: 'regulated.title', type: 'text', label: 'Regulated work: title', default: 'Gas and refrigerant: regulated work.', maxLength: 60 },
        {
          id: 'regulated.body',
          type: 'longText',
          label: 'Regulated work: text',
          default:
            'Work on gas appliances, and work on systems that hold refrigerant — heat pumps and air conditioning — is regulated. It must be done by people registered or certified for it, and most jobs end with paperwork that records what was installed and how it was tested.\n\nYour quotation says which registration or certificate applies to your job and what you receive at the end, so nothing about the paperwork is a surprise. Ask to see any registration we quote: you can check it with the body that issued it.',
          maxLength: 900,
          help: 'Add your own registrations, certifications and scheme memberships here once you hold them — never one you do not hold.',
        },
        { id: 'process.title', type: 'text', label: 'How a quote works: title', default: 'From request to quotation', maxLength: 60 },
        {
          id: 'process.steps',
          type: 'list',
          label: 'How a quote works: steps',
          itemLabel: 'Step',
          maxItems: 5,
          fields: [
            { id: 'title', type: 'text', label: 'Step', default: '', maxLength: 60, required: true },
            { id: 'body', type: 'longText', label: 'Explanation', default: '', maxLength: 300 },
          ],
          default: [
            { title: 'You tell us about the home', body: 'The request form takes a few minutes: the work, the system now, the home and how to reach you. It commits you to nothing.' },
            { title: 'We ask, or we survey', body: 'We reply the way you asked — with a question or two, a request for a photo of the boiler or the label on a unit, or to arrange a survey.' },
            { title: 'You receive a written quotation', body: 'The design, the equipment, the work, the paperwork and the price, to read in your own time.' },
            { title: 'You decide', body: 'Work is booked only when you accept the quotation. Until then nothing is agreed and nothing is owed.' },
          ],
        },
        { id: 'home.closingTitle', type: 'text', label: 'Closing: title', default: 'Tell us about your home.', maxLength: 60 },
        { id: 'home.closingBody', type: 'longText', label: 'Closing: text', default: 'A request is not a booking. It starts the conversation, and you decide once you have the quotation.', maxLength: 300 },
      ],
    },
    {
      id: 'about',
      label: 'About page',
      fields: [
        { id: 'about.title', type: 'text', label: 'Title', default: 'Heating and air, designed for the house.', maxLength: 80, required: true },
        { id: 'about.intro', type: 'longText', label: 'Introduction', default: 'We install, service and repair heating, heat pumps, air conditioning and ventilation in homes and small workplaces — and we explain what we found in words you do not need a manual for.', maxLength: 400 },
        {
          id: 'about.body',
          type: 'longText',
          label: 'Text',
          default:
            'Heating and cooling are easy to get roughly right and hard to get properly right. A system sized for the old boiler, a unit in the wrong place or a fan that moves the wrong air will work, but never well.\n\nSo we start with the house: the rooms, the walls, the windows and how you live in it. A quotation from us says what we would install, why, and what you would receive at the end — never a promise we cannot keep.',
          maxLength: 2000,
        },
        { id: 'about.image', type: 'image', label: 'Photo', default: null, aspect: '4:5', help: 'Without one, the bundled demonstration photograph is shown.' },
        {
          id: 'about.principles',
          type: 'list',
          label: 'How we work',
          itemLabel: 'Principle',
          maxItems: 4,
          fields: [
            { id: 'title', type: 'text', label: 'Title', default: '', maxLength: 50, required: true },
            { id: 'body', type: 'longText', label: 'Text', default: '', maxLength: 300 },
          ],
          default: [
            { title: 'Survey before we size', body: 'Equipment is chosen from the rooms it serves, not from a rule of thumb or the label on the old one.' },
            { title: 'Say it plainly', body: 'You hear what we found and what it would take, before any work or repair is agreed.' },
            { title: 'Leave it set up', body: 'Controls set, the system shown to you, and the paperwork left where you can find it.' },
          ],
        },
      ],
    },
    {
      id: 'areas',
      label: 'Service areas page',
      description: 'The list of areas itself is in Settings → Service areas.',
      fields: [
        { id: 'areas.title', type: 'text', label: 'Title', default: 'Where we work', maxLength: 60, required: true },
        { id: 'areas.intro', type: 'longText', label: 'Introduction', default: 'If your street is not listed, ask anyway — we will tell you straight away whether we can help.', maxLength: 400 },
        { id: 'areas.image', type: 'image', label: 'Photo', default: null, aspect: '16:9', help: 'Without one, the bundled demonstration photograph is shown.' },
      ],
    },
    {
      id: 'contact',
      label: 'Contact page',
      description: 'Your phone number, email and address are in Settings → Business details.',
      fields: [
        { id: 'contact.intro', type: 'longText', label: 'Introduction', default: 'The quickest way to a quotation is the request form. For anything else, call or email.', maxLength: 300 },
        { id: 'contact.hours', type: 'text', label: 'When you answer', default: '', maxLength: 80, help: 'Optional, e.g. “Monday to Friday, 8 am to 5 pm”. Leave empty to hide it. Never promise hours you do not keep.' },
      ],
    },
    {
      id: 'faq',
      label: 'Questions and answers',
      fields: [
        { id: 'faq.title', type: 'text', label: 'Title', default: 'Questions', maxLength: 60 },
        {
          id: 'faq.items',
          type: 'list',
          label: 'Questions',
          itemLabel: 'Question',
          maxItems: 8,
          fields: [
            { id: 'question', type: 'text', label: 'Question', default: '', maxLength: 120, required: true },
            { id: 'answer', type: 'longText', label: 'Answer', default: '', maxLength: 600 },
          ],
          default: [
            { question: 'Is sending a request the same as booking?', answer: 'No. The form asks for a quotation. Nothing is booked until you have read the written quotation and accepted it.' },
            { question: 'Can I use the form if my heating has broken down?', answer: 'Yes — but it is read when we are next at a desk, so it is not an emergency line. If you smell gas, a carbon monoxide alarm is sounding or anyone feels unwell, leave the house and call the gas emergency line or the emergency services.' },
            { question: 'Is my home suitable for a heat pump?', answer: 'Many homes are, sometimes after other work such as insulation or larger radiators. A survey and a room-by-room heat loss calculation answer the question properly; we will say plainly if it does not suit.' },
            { question: 'Can you tell me about grants?', answer: 'Schemes and their rules change. When we quote, we tell you which schemes we know apply to your home on the day — we never quote a grant as certain before it is confirmed.' },
            { question: 'Do you need to see the boiler or unit before quoting?', answer: 'Often, yes — or a photo of it and its label. It tells us what is there and how it is connected.' },
          ],
        },
      ],
    },
    {
      id: 'privacy',
      label: 'Privacy page',
      description: 'Check this text against how you actually handle requests before you publish.',
      fields: [
        {
          id: 'privacy.body',
          type: 'longText',
          label: 'Text',
          maxLength: 5000,
          default:
            'When you send a request through this website, we receive what you enter: your name, your email address and/or phone number, the area (and postcode, if you give it), your answers about the work, your system and your home, and any description. We use them only to reply to you and to prepare a quotation.\n\nYour request is stored in this website’s own database, which only the owners of the business can open after signing in. It is never sold or used for advertising.\n\nThis website does not use advertising or tracking cookies, and the request form does not save what you type in your browser.\n\nWe keep requests for as long as we need them to reply, to quote and to keep basic business records, then delete them. To see, correct or delete what we hold about you, contact us using the details on the Contact page.',
        },
      ],
    },
    {
      id: 'footer',
      label: 'Footer',
      fields: [
        { id: 'footer.note', type: 'text', label: 'Short line', default: 'Heating, heat pumps, air conditioning and ventilation.', maxLength: 80 },
        { id: 'footer.legal', type: 'text', label: 'Legal line', default: '', maxLength: 160, help: 'Optional: your company name and number, and any registration you actually hold. Leave empty to hide it.' },
        { id: 'footer.instagram', type: 'link', label: 'Instagram address', default: '', allow: ['https'], help: 'Optional: https://www.instagram.com/…' },
        { id: 'footer.ownerLink', type: 'toggle', label: 'Show “Owner sign-in” in the footer', default: true },
      ],
    },
    {
      id: 'seo',
      label: 'Search engines',
      fields: [
        { id: 'seo.description', type: 'longText', label: 'Home page description', default: 'Heating, ventilation and air conditioning for homes and small workplaces: boilers and heating systems, air source heat pumps, air conditioning, ventilation, servicing and repairs.', maxLength: 300, help: 'What search results show under your name: one or two plain sentences.' },
      ],
    },
  ],
});

export default siteContent;
