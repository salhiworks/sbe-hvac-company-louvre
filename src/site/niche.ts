// Temperate's services and the questions the request form asks for each.
// `service-business-engine setup` installs them in a new Supabase project;
// after that the owner changes them in the dashboard (Services, Request form)
// and this file is only used for the development preview and the demo.
// Option ids and question keys are permanent: change a label freely, never
// reuse an id for a different meaning.
//
// What a heating, ventilation and air-conditioning contractor needs before
// replying (DESIGN.md, "The business"): the work, what heats or cools the
// home now (fuel, boiler type, radiators or underfloor, hot water), the home
// itself (type, age, size, insulation, outside space for a unit), and timing.
// What the form never asks: when the home is empty, alarm or key-safe codes,
// bank details, income or benefits. A request form is not an emergency line:
// the one "gas or carbon monoxide now?" question shows the safety notice
// (urgentNotice) at once.
import { defineServiceNiche } from '@profitstudio/service-business-engine';

const options = (...pairs: Array<[string, string]>) => pairs.map(([id, label]) => ({ id, label }));

/** Shown the moment a visitor answers "yes" to gas or carbon monoxide — never a response-time promise (at most 300 characters). */
export const URGENT_NOTICE =
  'This form is not for emergencies. Smell gas or a carbon monoxide alarm sounding? Open windows, turn the gas off at the meter if you can, go outside and call the gas emergency line: 0800 111 999 in Great Britain. If anyone feels unwell, call 999.';

/** Fuel or source: shared by heating, heat pumps and repairs. */
const heatingFuel = options(
  ['mains-gas', 'Mains gas'],
  ['oil', 'Heating oil'],
  ['lpg', 'LPG (bottled or tank gas)'],
  ['electric', 'Electric heaters or storage heaters'],
  ['heat-pump', 'A heat pump'],
  ['solid', 'Wood, coal or another solid fuel'],
  ['none', 'No central heating'],
  ['unsure', 'Not sure'],
);

export const niche = defineServiceNiche({
  id: 'hvac',
  label: 'HVAC Company',
  contact: { mode: 'email_or_phone', preferred: ['email', 'phone', 'text'] },
  location: { area: 'required', postcode: 'optional', address: 'hidden' },
  description: 'optional',
  urgentNotice: URGENT_NOTICE,
  questions: {
    // ---- Safety first (repairs) ----
    danger_now: {
      kind: 'yesNo',
      label: 'Can you smell gas, is a carbon monoxide alarm sounding, or does anyone feel dizzy, sick or drowsy near an appliance?',
      required: true,
      urgentWhen: 'yes',
    },

    // ---- The work (the form's first step) ----
    heating_job: {
      kind: 'select',
      label: 'What would you like done?',
      required: true,
      options: options(
        ['replace-boiler', 'Replace a boiler'],
        ['new-system', 'A new or extended heating system'],
        ['radiators', 'Add, move or replace radiators'],
        ['controls', 'Better controls — thermostats, timers, zones'],
        ['change-fuel', 'Move off oil, LPG or electric heaters'],
        ['advice', 'I’d like advice first'],
      ),
    },
    hp_interest: {
      kind: 'select',
      label: 'What are you thinking about?',
      required: true,
      options: options(
        ['replace', 'Replacing my heating with a heat pump'],
        ['hybrid', 'A heat pump working alongside a boiler'],
        ['new-build', 'Heating for a new build or extension'],
        ['suitable', 'Finding out whether my home is suitable'],
      ),
    },
    ac_purpose: {
      kind: 'select',
      label: 'What should it do?',
      required: true,
      options: options(['cool', 'Cool rooms in summer'], ['cool-heat', 'Cool in summer and heat in winter'], ['advice', 'I’m not sure yet — I’d like advice']),
    },
    ac_rooms: {
      kind: 'multiSelect',
      label: 'Which rooms?',
      required: true,
      options: options(
        ['bedrooms', 'Bedrooms'],
        ['living', 'Living room'],
        ['office', 'A home office'],
        ['loft', 'A loft room or conservatory'],
        ['garden-room', 'A garden room or outbuilding'],
        ['business', 'A shop, studio or small office'],
      ),
    },
    room_count: { kind: 'number', label: 'How many rooms in all?', unit: 'count', integer: true, min: 1, max: 12 },
    vent_problem: {
      kind: 'multiSelect',
      label: 'What are you noticing?',
      required: true,
      options: options(
        ['condensation', 'Condensation on windows'],
        ['mould', 'Black mould on walls or ceilings'],
        ['steam', 'A bathroom or kitchen that stays steamy'],
        ['stuffy', 'Stuffy rooms or lingering smells'],
        ['fan-broken', 'An extractor fan that doesn’t work'],
        ['renovation', 'A renovation that needs ventilation'],
      ),
    },
    vent_rooms: {
      kind: 'multiSelect',
      label: 'Where?',
      options: options(['bathroom', 'Bathroom or shower room'], ['kitchen', 'Kitchen'], ['bedrooms', 'Bedrooms'], ['utility', 'Utility room'], ['whole', 'The whole home']),
    },
    service_what: {
      kind: 'multiSelect',
      label: 'What needs servicing?',
      required: true,
      options: options(['gas-boiler', 'A gas boiler'], ['oil-boiler', 'An oil boiler'], ['heat-pump', 'A heat pump'], ['ac', 'Air conditioning'], ['mvhr', 'A whole-home ventilation unit']),
    },
    unit_count: { kind: 'number', label: 'How many appliances or units?', help: 'Count each indoor air-conditioning unit separately.', unit: 'count', integer: true, min: 1, max: 20 },
    landlord: { kind: 'yesNo', label: 'Is it in a property you let to tenants?', help: 'Rented homes need regular safety checks; we will say what applies.' },
    fault_system: {
      kind: 'select',
      label: 'What is the problem with?',
      required: true,
      options: options(
        ['gas-boiler', 'A gas boiler'],
        ['oil-boiler', 'An oil or LPG boiler'],
        ['heat-pump', 'A heat pump'],
        ['ac', 'Air conditioning'],
        ['ventilation', 'Ventilation or an extractor fan'],
        ['controls', 'A thermostat or the controls'],
        ['unsure', 'Not sure'],
      ),
    },
    fault_symptoms: {
      kind: 'multiSelect',
      label: 'What is happening?',
      required: true,
      options: options(
        ['no-heat', 'No heating'],
        ['no-hot-water', 'No hot water'],
        ['cold-radiators', 'Some radiators stay cold'],
        ['pressure', 'The pressure keeps dropping'],
        ['leak', 'Leaking or dripping'],
        ['noise', 'New or unusual noises'],
        ['code', 'A fault code or warning light'],
        ['not-cooling', 'It isn’t cooling'],
      ),
    },

    // ---- The system now (the form's second step) ----
    heating_fuel: { kind: 'select', label: 'What heats your home now?', required: true, options: heatingFuel },
    boiler_type: {
      kind: 'select',
      label: 'If you have a boiler, which kind?',
      help: 'A combi heats water as you use it; the others store it in a tank or cylinder.',
      options: options(['combi', 'A combi — no hot water tank'], ['system', 'A boiler with a hot water cylinder'], ['regular', 'A boiler with tanks in the loft too'], ['none', 'There is no boiler'], ['unsure', 'Not sure']),
    },
    emitters: {
      kind: 'select',
      label: 'How is the heat given out?',
      options: options(['radiators', 'Radiators'], ['underfloor', 'Underfloor heating'], ['mixed', 'Some of each'], ['heaters', 'Separate heaters in each room'], ['none', 'Nothing yet']),
    },
    radiators_count: { kind: 'number', label: 'Roughly how many radiators?', help: 'A rough count is fine.', unit: 'count', integer: true, min: 0, max: 40 },
    hot_water: {
      kind: 'select',
      label: 'Is there room for a hot water cylinder?',
      help: 'Most heat pumps store hot water: a cupboard about the size of a wardrobe.',
      options: options(['have-one', 'There is one already'], ['room', 'Yes, there is a cupboard or space'], ['tight', 'Space is tight'], ['unsure', 'Not sure']),
    },
    system_age: {
      kind: 'select',
      label: 'Roughly how old is it?',
      options: options(['under-5', 'Less than 5 years'], ['5-15', '5 to 15 years'], ['over-15', 'More than 15 years'], ['unsure', 'Not sure']),
    },
    existing_ac: {
      kind: 'select',
      label: 'Is there any cooling now?',
      options: options(['none', 'None'], ['portable', 'Portable units'], ['replace', 'Fixed units we want to replace'], ['add', 'Fixed units — we want more rooms']),
    },
    existing_vent: {
      kind: 'select',
      label: 'What ventilation is there now?',
      options: options(['fans-work', 'Extractor fans that work'], ['fans-weak', 'Fans that are weak or broken'], ['vents', 'Only window or wall vents'], ['whole-home', 'A whole-home system'], ['none', 'Nothing'], ['unsure', 'Not sure']),
    },
    last_serviced: {
      kind: 'select',
      label: 'When was it last serviced?',
      options: options(['year', 'In the last year'], ['two-years', 'One to two years ago'], ['longer', 'Longer ago'], ['unsure', 'Never, or I don’t know']),
    },
    unit_make: { kind: 'text', label: 'Make and model, if you know them', help: 'From the label on the front or the manual.', maxLength: 80 },
    error_code: { kind: 'text', label: 'Any code or message on the display?', maxLength: 60 },

    // ---- The home (the form's third step) ----
    property_type: {
      kind: 'select',
      label: 'What kind of home is it?',
      required: true,
      options: options(['detached', 'A detached house'], ['semi', 'A semi-detached house'], ['terraced', 'A terraced house'], ['bungalow', 'A bungalow'], ['flat', 'A flat or apartment'], ['workplace', 'A shop, studio or office']),
    },
    property_age: {
      kind: 'select',
      label: 'Roughly when was it built?',
      help: 'A guess is fine — it says a lot about the walls and the heat they keep.',
      options: options(['pre-1930', 'Before about 1930'], ['1930-1980', 'About 1930 to 1980'], ['1980-2000', 'About 1980 to 2000'], ['post-2000', 'After 2000'], ['unsure', 'Not sure']),
    },
    bedrooms: { kind: 'number', label: 'How many bedrooms?', help: 'Zero for a studio or a workplace.', unit: 'count', integer: true, min: 0, max: 12 },
    bathrooms: { kind: 'number', label: 'How many bathrooms and shower rooms?', unit: 'count', integer: true, min: 0, max: 8 },
    insulation: {
      kind: 'multiSelect',
      label: 'What insulation do you know about?',
      help: 'Tick only what you know — “not sure” is a fine answer.',
      options: options(['loft', 'Loft insulation'], ['walls', 'Cavity or solid wall insulation'], ['glazing', 'Double or triple glazing throughout'], ['floor', 'Floor insulation'], ['unsure', 'Not sure']),
    },
    outdoor_space: {
      kind: 'select',
      label: 'Is there space outside for a unit?',
      help: 'Outdoor units sit against an outside wall, on the ground or on brackets.',
      options: options(['garden', 'Yes — a garden, yard or driveway beside the house'], ['small', 'A small yard or balcony'], ['none', 'No outside space'], ['unsure', 'Not sure']),
    },
    epc: {
      kind: 'select',
      label: 'Does the home have an energy performance certificate (EPC)?',
      help: 'Some schemes ask for one. We will tell you if yours does.',
      options: options(['yes', 'Yes'], ['no', 'No'], ['unsure', 'Not sure']),
    },
    leasehold: { kind: 'yesNo', label: 'Will you need a landlord’s or freeholder’s permission?', help: 'Common for flats: outdoor units change the outside of the building.' },

    // ---- Timing (with where, on "You and where") ----
    work_timing: {
      kind: 'select',
      label: 'When would suit you?',
      help: 'A preference to plan around — not a booking.',
      options: options(['soon', 'In the next few weeks'], ['season', 'Before the next cold or hot spell'], ['later', 'In a few months'], ['with-building', 'Alongside other building work'], ['flexible', 'I’m flexible']),
    },
  },
  services: [
    {
      slug: 'heating-systems',
      name: 'Heating systems and boilers',
      summary: 'Boiler replacements, new and extended systems, radiators and controls — sized to the home, not to the old boiler.',
      description:
        'A replacement starts with the home rather than the old boiler: how many rooms, radiators and bathrooms, how the water is heated, and how warm each room actually gets now. From that we size the new system and say whether the radiators, pipework and controls can stay.\n\nWork on gas appliances is regulated and must be carried out by an engineer registered for it; the quotation names the registration that applies to your job and the paperwork you receive when it is finished.\n\n- A survey of the existing system and the rooms it heats\n- Boiler, cylinder, radiators and pipework as needed\n- Thermostats, timers and zone controls\n- Commissioning, a handover and the paperwork for the work',
      priceNote: 'Quoted after a survey',
      questions: ['heating_job', 'heating_fuel', 'boiler_type', 'radiators_count', 'system_age', 'property_type', 'bedrooms', 'bathrooms', 'work_timing'],
    },
    {
      slug: 'heat-pumps',
      name: 'Air source heat pumps',
      summary: 'Heat pumps designed room by room: heat loss first, then the unit, the radiators and the hot water cylinder.',
      description:
        'A heat pump works best when it is designed around the house: a room-by-room heat loss calculation, radiators or underfloor heating sized to run at lower temperatures, a hot water cylinder, and a sensible place outside for the unit. We start there, and we say plainly if your home needs other work first.\n\nPlanning rules, noise limits and any grant or scheme depend on where you live and change over time. The quotation says what applies to your home on the day — never a promise of savings.\n\n- A survey and a room-by-room heat loss calculation\n- The outdoor unit, cylinder and controls\n- Radiator or pipework changes where the design needs them\n- Commissioning, a handover and the paperwork for the work',
      priceNote: 'Quoted after a heat loss survey',
      questions: ['hp_interest', 'heating_fuel', 'emitters', 'hot_water', 'property_type', 'property_age', 'bedrooms', 'insulation', 'outdoor_space', 'epc', 'work_timing'],
    },
    {
      slug: 'air-conditioning',
      name: 'Air conditioning',
      summary: 'Wall-mounted and multi-room split systems for bedrooms, offices and garden rooms — cooling, or cooling and heating.',
      description:
        'A split system has an indoor unit in the room and an outdoor unit outside, joined by refrigerant pipework and a drain. Most of the planning is about routes: where each unit can go, how the pipes reach it, and where the water drains.\n\nHandling refrigerant is regulated and needs a certified engineer; the quotation says how your system is installed, tested and recorded.\n\n- A survey of rooms, wall positions and pipe routes\n- Indoor and outdoor units, pipework, trunking and drains\n- The electrical supply the units need\n- Commissioning, a handover and the paperwork for the work',
      priceNote: 'Quoted per room after a survey',
      questions: ['ac_purpose', 'ac_rooms', 'room_count', 'existing_ac', 'property_type', 'outdoor_space', 'leasehold', 'work_timing'],
    },
    {
      slug: 'ventilation',
      name: 'Ventilation and condensation',
      summary: 'Extractor fans, whole-home ventilation and the causes of condensation and mould, found before anything is fitted.',
      description:
        'Condensation and mould usually come from moist air with nowhere to go. We look at where it appears, how the home is heated and ventilated now, and what has changed — new windows, a sealed fireplace, more people at home — before suggesting fans, a whole-home system or something simpler.\n\n- A look at where and when moisture appears\n- Bathroom, kitchen and utility extractor fans\n- Whole-home ventilation with heat recovery, where it suits the home\n- Advice on what else helps, in plain words',
      priceNote: 'Quoted after a visit',
      questions: ['vent_problem', 'vent_rooms', 'existing_vent', 'property_type', 'property_age', 'bedrooms', 'work_timing'],
    },
    {
      slug: 'servicing',
      name: 'Servicing and maintenance',
      summary: 'Regular servicing for boilers, heat pumps, air conditioning and ventilation units, with a written record each time.',
      description:
        'A service is a check of how an appliance is running: cleaning, testing and adjusting, then a written record of what was found. If something needs repairing, you hear what and why before any further work is agreed.\n\nIf you let a property, there are regular safety checks you are responsible for; we will tell you what applies to your appliances.\n\n- Boilers, heat pumps, air conditioning and ventilation units\n- Cleaning, testing and adjusting\n- A written record of every visit\n- Advice before any repair is agreed',
      priceNote: 'Quoted per appliance',
      questions: ['service_what', 'unit_count', 'landlord', 'last_serviced', 'unit_make', 'property_type', 'work_timing'],
    },
    {
      slug: 'repairs',
      name: 'Repairs and fault finding',
      summary: 'No heat, no hot water, cold radiators, noisy units or fault codes — traced, explained and quoted before repair.',
      description:
        'Most faults are found by checking one part of the system at a time until the cause is clear. We explain what we found and what it would take to put right, before any repair goes ahead.\n\nIf you smell gas, a carbon monoxide alarm is sounding or anyone feels unwell, this is not the way to reach help: leave the house and call the gas emergency line or the emergency services (the request form says how).\n\n- Boilers, heat pumps, air conditioning and controls\n- No heat, no hot water, pressure and leaks\n- Noises, fault codes and warning lights\n- Repairs once the cause is known',
      priceNote: 'Quoted after we have talked it through',
      questions: ['danger_now', 'fault_system', 'fault_symptoms', 'system_age', 'unit_make', 'error_code', 'property_type', 'work_timing'],
    },
  ],
});

export default niche;
