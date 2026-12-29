import { leadCoaches } from './trainers'

export type FaqPair = readonly [string, string]

export type ServicePageCopy = {
  whoTitle: string
  who: string
  sessionTitle: string
  session: string
  includedTitle: string
  included: string[]
  notIncluded: string[]
  spaceTitle: string
  space: string
  localTitle: string
  local: string
  coachNames: string[]
  faqs: FaqPair[]
}

const coachesFor = (names: string[]) => leadCoaches.filter((coach) => names.includes(coach.name))

export const SERVICE_PAGE_COPY: Record<string, ServicePageCopy> = {
  'personal-training': {
    whoTitle: 'Who private strength training at home is for',
    who: 'This hour is for people who want a personal trainer in their villa or home. Beginners can book. Say so in the first WhatsApp. If you already train, tell us the kit you have and the goal you want.',
    sessionTitle: 'What a 60-minute strength session looks like',
    session: 'Your trainer comes to the address on the quote. You train squats, hinges, pushing, pulling and simple conditioning. The pace matches your level. The hour ends with a clear finish.',
    includedTitle: 'What a strength pack includes',
    included: [
      'A personal trainer at your villa or home for each 60-minute session',
      'Packs of 3, 5 or 10 sessions, with a minimum of 3 sessions',
      'Portable kit when the plan needs it, or use of kit you already own',
      'A written quote that names the instructor, the time, the address and the total',
      'WhatsApp scheduling, with replies between 08:00 and 20:00 Bali time',
    ],
    notIncluded: [
      'Physiotherapy, diagnosis or injury treatment',
      'A studio membership or a reformer',
      'A held slot before you accept the written quote',
    ],
    spaceTitle: 'Space you need for home strength training',
    space: 'A clear living-room floor is enough for most sessions. A villa gym helps and is not required. Tell us about a gate, a lobby or parking.',
    localTitle: 'Bali villas and Jakarta homes',
    local: 'Bali sessions usually run in a villa living room or a dry deck. Jakarta sessions usually run in an apartment or a landed house. Open the Bali or Jakarta page for local access notes.',
    coachNames: ['Indra', 'Putri'],
    faqs: [
      ['How do I book a personal trainer at home?', 'Send the city, the area, private strength training, a two-hour window and the number of people on WhatsApp +62 811-3803-488. We check the instructor and the room, then send a written quote.'],
      ['What is the minimum booking?', 'Personal training is sold as packs of 3, 5 or 10 sessions. The minimum is 3 sessions. Three or more people book a group session.'],
      ['Can two people share a strength session?', 'A second adult can join a pack session for the published extra fee. The quote lists who is joining. Boxing stays one person.'],
      ['Do I need a home gym?', 'No. A clear floor is enough for most sessions. Tell us about any dumbbells or a bench you already have.'],
      ['Who will coach my pack?', 'The written quote names the instructor. Indra coaches strength training and has trained clients in Bali since 2021. You can ask for English or Indonesian.'],
      ['When can I reschedule?', 'Free rescheduling is available up to 24 hours before the session, if supply allows. Inside 24 hours, the session is charged.'],
    ],
  },
  'private-yoga': {
    whoTitle: 'Who private yoga at home is for',
    who: 'Private yoga at home is for one or two people who want a teacher in their villa or apartment. Beginners can book. A partner can share the hour when two mats fit.',
    sessionTitle: 'What a private yoga session looks like',
    session: 'The teacher leads a 60-minute class matched to the people in the room. It can be Hatha, Vinyasa, Yin or a gentle beginner class. The hour starts with breath and ends with a quiet close.',
    includedTitle: 'What a private yoga pack includes',
    included: [
      'A private yoga teacher at your villa or home for each 60-minute session',
      'Packs of 3, 5 or 10 sessions, with a minimum of 3 sessions',
      'Mats and basic props as listed on the written quote',
      'A class for one person, or two people with the published extra fee',
      'WhatsApp scheduling and a written quote before you pay',
    ],
    notIncluded: [
      'A medical treatment or a physiotherapy session',
      'A second guest on services that stay one person, such as boxing',
      'A held slot before you accept the written quote',
    ],
    spaceTitle: 'A quiet floor and room for the mats',
    space: 'Yoga needs a quiet, level floor. Indoor tile or wood is better than a wet deck. A pair class needs space for two mats.',
    localTitle: 'Villa yoga in Bali and apartment yoga in Jakarta',
    local: 'Bali guests often book a cooler morning class. Jakarta residents often book before work or after dinner. Open the Bali or Jakarta yoga page for local notes.',
    coachNames: ['Viona'],
    faqs: [
      ['Can I book private yoga if I have never taken a class?', 'Yes. Say that it is your first class and the language you prefer. The teacher can keep the hour simple.'],
      ['Can two people share private yoga?', 'Yes. One or two adults can practise. A second person adds the published extra fee. Three or more people book a group session.'],
      ['Do I need to buy mats?', 'Tell us how many mats you have. The quote lists any mats or props the teacher will bring.'],
      ['Who teaches private yoga?', 'Viona coaches yoga. She completed 200-hour Yoga Alliance teacher training at Bali Yoga Hub in Ubud and teaches in English. The quote names the teacher for your pack.'],
      ['Where does the class happen?', 'At your villa or home. Travel is included in Canggu, Seminyak, Sanur and Ubud, and in South and Central Jakarta. Other areas are on request.'],
      ['How do I book private yoga?', 'Send the city, the area, private yoga, a two-hour window and one or two people on WhatsApp +62 811-3803-488. We send a written quote after the availability check.'],
    ],
  },
  'mat-pilates': {
    whoTitle: 'Who private mat Pilates at home is for',
    who: 'Mat Pilates at home is for people who want core, posture and controlled strength without a reformer. You do not need studio experience.',
    sessionTitle: 'What a mat Pilates session looks like',
    session: 'The instructor coaches precise mat work for 60 minutes. Expect breath, bridges, rolls, side work and balance. The pace stays controlled.',
    includedTitle: 'What a mat Pilates pack includes',
    included: [
      'A Pilates instructor at your villa or home for each 60-minute session',
      'Packs of 3, 5 or 10 sessions, with a minimum of 3 sessions',
      'A mat session with no reformer required',
      'Portable mats and small props as listed on the written quote',
      'WhatsApp scheduling and a written quote before you pay',
    ],
    notIncluded: [
      'A reformer, Cadillac or studio rig',
      'Physiotherapy or injury treatment',
      'A held slot before you accept the written quote',
    ],
    spaceTitle: 'The floor you need for mat Pilates',
    space: 'You need a dry, level rectangle of about two metres by two metres per mat. Move furniture. A wet pool deck is a poor substitute.',
    localTitle: 'Villa floors in Bali and apartment floors in Jakarta',
    local: 'Bali sessions work best on indoor timber or tile. Jakarta sessions need rugs and low tables moved first. Open the Bali or Jakarta Pilates page for local notes.',
    coachNames: ['Putri'],
    faqs: [
      ['Do I need a reformer for mat Pilates at home?', 'No. These sessions are classic mat work. We do not bring a reformer.'],
      ['Can two people share mat Pilates?', 'A second adult can join for the published extra fee when two mats fit. Three or more people book a group session.'],
      ['What space do I need?', 'A dry, level floor with room to lie down and reach sideways. About two metres by two metres per mat is a useful start.'],
      ['Who teaches mat Pilates?', 'Putri coaches Pilates. She has taught in Bali studios from Canggu to Renon and trained in posture-based Pilates with Vor Academy. The quote names the instructor.'],
      ['Is mat Pilates the same as physiotherapy?', 'No. It is fitness coaching. If you have pain or a clinical concern, see a qualified clinician first.'],
      ['How do I book mat Pilates?', 'Send the city, the area, mat Pilates, a two-hour window and the number of people on WhatsApp +62 811-3803-488. We send a written quote after the availability check.'],
    ],
  },
  'mobility-coaching': {
    whoTitle: 'Who assisted stretching at home is for',
    who: 'Mobility coaching is for people who sit for long hours, travel often, or feel stiff after training. It is not physiotherapy.',
    sessionTitle: 'What a mobility session looks like',
    session: 'The coach checks how you move, then mixes active mobility and assisted stretching with your consent. You can stop any shape.',
    includedTitle: 'What a mobility pack includes',
    included: [
      'A mobility coach at your villa or home for each 60-minute session',
      'Packs of 3, 5 or 10 sessions, with a minimum of 3 sessions',
      'Active mobility and assisted stretching with consent',
      'A written quote that names the coach, the time, the address and the total',
      'WhatsApp scheduling',
    ],
    notIncluded: [
      'Diagnosis, rehabilitation or pain treatment',
      'Forced stretching',
      'A held slot before you accept the written quote',
    ],
    spaceTitle: 'A mat, a chair and room to stand',
    space: 'Clear a mat-sized floor. A stable chair helps. Tell us if the only space is a narrow corridor.',
    localTitle: 'Desk weeks in Jakarta and travel weeks in Bali',
    local: 'Jakarta residents often book after office days. Bali guests often book after flights or surf. The session still happens on a clear indoor floor.',
    coachNames: ['Indra'],
    faqs: [
      ['Is assisted stretching the same as physiotherapy?', 'No. It is non-clinical mobility coaching. It does not treat injury.'],
      ['Will the coach force a stretch?', 'No. Assisted stretching happens with your consent. You can decline any shape.'],
      ['Can two people share a mobility session?', 'A second adult can join for the published extra fee when the room allows.'],
      ['What space do I need?', 'A mat-sized clear floor and a stable chair. A wall can help with balance.'],
      ['How do I book mobility coaching?', 'Send the city, the area, mobility coaching, a two-hour window and the number of people on WhatsApp +62 811-3803-488.'],
      ['When can I reschedule?', 'Free rescheduling is available up to 24 hours before the session, if supply allows. Inside 24 hours, the session is charged.'],
    ],
  },
  'boxing-fitness': {
    whoTitle: 'Who pad-only boxing fitness is for',
    who: 'Boxing fitness is for one adult who wants pad work, footwork and conditioning. There is no sparring. A partner cannot join the same hour.',
    sessionTitle: 'What a boxing fitness session looks like',
    session: 'The coach brings pads. You work stance, simple punches and conditioning. The room is checked for clearance and noise before the quote is confirmed.',
    includedTitle: 'What a boxing pack includes',
    included: [
      'A boxing coach at your villa or home for each 60-minute session',
      'Packs of 3, 5 or 10 sessions, with a minimum of 3 sessions',
      'Pads brought by the coach',
      'A space check for clearance and noise before confirmation',
      'A written quote that names the coach, the room and the total',
    ],
    notIncluded: [
      'Sparring, a ring or contact with another guest',
      'A second person on the same boxing hour',
      'A held slot before you accept the written quote',
    ],
    spaceTitle: 'Ceiling height, floor grip and neighbours',
    space: 'You need a clear floor of about three metres by three metres and ceiling height for arm work. Wet decks and thin walls can fail the space check.',
    localTitle: 'Villa pad work in Bali and apartment pad work in Jakarta',
    local: 'Bali villas need a dry floor and neighbour-aware noise. Jakarta apartments need a building that allows the sound of pads.',
    coachNames: ['Indra'],
    faqs: [
      ['Is there sparring in boxing fitness?', 'No. The session is pad-only work. There is no ring and no contact with another guest.'],
      ['Can two people book boxing together?', 'No. Boxing stays one guest. If two people want to train, book two packs or choose another service.'],
      ['What space do I need?', 'A clear floor of about three metres by three metres, ceiling height for arm work, and neighbour-aware noise.'],
      ['Do I need my own pads?', 'No. The coach brings pads.'],
      ['How do I book boxing fitness?', 'Send the city, the area, boxing fitness, a two-hour window and one person on WhatsApp +62 811-3803-488. Describe the room.'],
      ['When can I reschedule?', 'Free rescheduling is available up to 24 hours before the session, if supply allows. Inside 24 hours, the session is charged.'],
    ],
  },
  'guided-meditation': {
    whoTitle: 'Who private guided meditation is for',
    who: 'Guided meditation is for one or two adults who want a quiet, coached sit. It is not therapy.',
    sessionTitle: 'What a guided meditation session looks like',
    session: 'The instructor helps you settle, then guides breath and attention for 60 minutes. You can sit on a cushion or a chair.',
    includedTitle: 'What a meditation pack includes',
    included: [
      'A meditation instructor at your villa or home for each 60-minute session',
      'Packs of 3, 5 or 10 sessions, with a minimum of 3 sessions',
      'A quiet sit for one person, or two people with the published extra fee',
      'A written quote that names the instructor, the time, the address and the total',
      'WhatsApp scheduling',
    ],
    notIncluded: [
      'Therapy or clinical mental-health care',
      'A 10-person group meditation class',
      'A held slot before you accept the written quote',
    ],
    spaceTitle: 'A quiet room matters more than a view',
    space: 'Choose a room where the door can close. Tell us about household noise or building works.',
    localTitle: 'Quiet hours in Bali villas and Jakarta apartments',
    local: 'Bali villas can be noisy at midday. Jakarta apartments share walls. Name noise before the quote.',
    coachNames: [],
    faqs: [
      ['Is guided meditation a therapy session?', 'No. It is a calm, guided sit. For clinical support, please see a licensed professional.'],
      ['Can two people share guided meditation?', 'Yes. One or two adults can sit. A second person adds the published extra fee.'],
      ['Do I need to sit on the floor?', 'No. A chair is fine if that is more comfortable.'],
      ['What room works best?', 'A quiet room with a door that can close. Name cleaning crews or renovation noise before the quote.'],
      ['How do I book guided meditation?', 'Send the city, the area, guided meditation, a two-hour window and one or two people on WhatsApp +62 811-3803-488.'],
      ['When can I reschedule?', 'Free rescheduling is available up to 24 hours before the session, if supply allows. Inside 24 hours, the session is charged.'],
    ],
  },
  'zumba-dance-fitness': {
    whoTitle: 'Who Zumba and dance fitness at your villa is for',
    who: 'Dance fitness is for people who want a fun cardio hour with simple steps. You do not need dance experience.',
    sessionTitle: 'What a dance fitness session looks like',
    session: 'The instructor leads simple steps to music for 60 minutes. The hour builds from a warm-up to a steady cardio block, then a cool-down.',
    includedTitle: 'What a dance fitness pack includes',
    included: [
      'A dance fitness instructor at your villa or home for each 60-minute session',
      'Packs of 3, 5 or 10 sessions, with a minimum of 3 sessions',
      'A personal pack for one person, or two people with the published extra fee',
      'A written quote that names the instructor, the time, the address and the total',
      'WhatsApp scheduling',
    ],
    notIncluded: [
      'A performance class or a nightclub booking',
      'A held slot before you accept the written quote',
      'Music at a volume the building does not allow',
    ],
    spaceTitle: 'Floor space, speakers and neighbours',
    space: 'You need room to step side to side. Tell us about downstairs neighbours and quiet hours. Wet stone is a slip risk.',
    localTitle: 'Villa groups in Bali and apartment cardio in Jakarta',
    local: 'Bali groups often book a terrace hour before dinner. Jakarta residents often book a living-room hour after work.',
    coachNames: [],
    faqs: [
      ['Do I need dance experience?', 'No. The steps are simple. You can ask for a gentler pace.'],
      ['Can a group book dance fitness?', 'Yes. Three to ten people book a group session at one flat price. One or two people book a personal pack.'],
      ['What space do I need?', 'Room to step side to side on a dry floor. Name music limits and neighbours on the first message.'],
      ['How do I book Zumba and dance fitness?', 'Send the city, the area, Zumba and dance fitness, a two-hour window and the number of people on WhatsApp +62 811-3803-488.'],
      ['Where can I see prices?', 'Current pack and group rates are on the pricing page. The written quote confirms the total for your dates.'],
      ['When can I reschedule?', 'Free rescheduling is available up to 24 hours before the session, if supply allows. Inside 24 hours, the session is charged.'],
    ],
  },
}

export function servicePageCopy(slug: string) {
  return SERVICE_PAGE_COPY[slug]
}

export function coachesForService(slug: string) {
  return coachesFor(SERVICE_PAGE_COPY[slug]?.coachNames || [])
}

export const CITY_SERVICE_FAQS: Record<string, FaqPair[]> = {
  'bali/personal-training': [
    ['Can I get a personal trainer to my villa in Bali?', 'Yes. A trainer comes to your villa or rented home. Travel is included in Canggu, Seminyak, Sanur and Ubud. Other Bali areas are on request.'],
    ['Which Canggu pockets are covered?', 'Canggu includes Berawa, Batu Bolong, Pererenan and Echo Beach. Petitenget sits with Seminyak. Send the pocket, not only “Bali”.'],
    ['What time is best for villa training?', 'Many guests train before 09:00 or after 16:00 to avoid midday heat. Keep an indoor floor free if rain is forecast.'],
    ['How many sessions should I book for a short stay?', 'A 3-session pack fits a short stay. A 5-session pack fits one or two weeks. The minimum is 3 sessions.'],
    ['Who will train me in Bali?', 'The written quote names the instructor. Indra coaches strength training and has trained more than 100 clients in Bali since 2021.'],
    ['How do I request a Bali villa trainer?', 'Send Bali, the area, private strength training, a two-hour window and the headcount on WhatsApp +62 811-3803-488.'],
  ],
  'jakarta/personal-training': [
    ['Can I book a personal trainer at home in Jakarta?', 'Yes. A trainer comes to your apartment or house. South and Central Jakarta are in-zone. North, West and East Jakarta are available by request.'],
    ['What should I send for a tower visit?', 'Send the building, the tower, the visitor-pass rule, a two-hour window in WIB and the headcount.'],
    ['Do I need a building gym?', 'No. A living-room floor is enough. A gym is only useful if it is private and management allows a visiting trainer.'],
    ['How many sessions should a resident book?', 'A 10-session pack suits a resident routine. A 3-session pack suits a short apartment stay. The minimum is 3 sessions.'],
    ['Who will train me in Jakarta?', 'The written quote names the instructor. Indra coaches strength training and works in English and Indonesian.'],
    ['How do I request a Jakarta home trainer?', 'Send Jakarta, the neighbourhood, private strength training, a two-hour window in WIB and the headcount on WhatsApp +62 811-3803-488.'],
  ],
  'bali/private-yoga': [
    ['Can I book private yoga at my Bali villa?', 'Yes. A teacher comes to your villa. One or two people can practise. Travel is included in Canggu, Seminyak, Sanur and Ubud.'],
    ['Is sunrise yoga possible?', 'Yes, if the villa and the teacher can meet that window. Keep an indoor room free in case the terrace is wet.'],
    ['Can a couple share a villa yoga class?', 'Yes. A second guest adds the published extra fee when two mats fit.'],
    ['Who teaches private yoga in Bali?', 'Viona coaches yoga. She completed 200-hour Yoga Alliance training in Ubud and teaches in English. The quote names the teacher.'],
    ['Which areas include travel?', 'Canggu, Seminyak, Sanur and Ubud. Berawa and Pererenan sit with Canggu. Petitenget sits with Seminyak. Other areas are on request.'],
    ['How do I book private yoga in Bali?', 'Send Bali, the area, private yoga, a two-hour window and one or two people on WhatsApp +62 811-3803-488.'],
  ],
  'jakarta/private-yoga': [
    ['Can I book private yoga in my Jakarta apartment?', 'Yes. A teacher comes to your home. One or two people can practise. South and Central Jakarta are in-zone.'],
    ['What room works in an apartment?', 'A quiet room with a door that can close and space for the mats. A view is optional.'],
    ['Can two people share yoga in Jakarta?', 'Yes. A second person adds the published extra fee when both mats fit.'],
    ['Who teaches private yoga in Jakarta?', 'Viona coaches yoga and teaches in English. The written quote names the teacher for your pack.'],
    ['Should I use WIB or Bali time?', 'Use Jakarta time (WIB) for the window. We reply from 08:00 to 20:00 Bali time.'],
    ['How do I book private yoga in Jakarta?', 'Send Jakarta, the neighbourhood, private yoga, a two-hour window in WIB and one or two people on WhatsApp +62 811-3803-488.'],
  ],
  'bali/mat-pilates': [
    ['Can I book mat Pilates at my Bali villa?', 'Yes. An instructor comes to your villa. No reformer is required. Travel is included in Canggu, Seminyak, Sanur and Ubud.'],
    ['What floor works for villa Pilates?', 'A dry indoor floor. Timber or tile is better than a wet pool deck.'],
    ['Can two guests share mat Pilates?', 'A second guest adds the published extra fee when two mats fit.'],
    ['Who teaches mat Pilates in Bali?', 'Putri coaches Pilates and has taught in Bali studios from Canggu to Renon. The quote names the instructor.'],
    ['Do I need to buy equipment?', 'No. Tell us what you have. Mats and small props are listed on the quote if needed.'],
    ['How do I book mat Pilates in Bali?', 'Send Bali, the area, mat Pilates, a two-hour window and the headcount on WhatsApp +62 811-3803-488.'],
  ],
  'jakarta/mat-pilates': [
    ['Can I book mat Pilates at home in Jakarta?', 'Yes. An instructor comes to your apartment or house. No reformer is required.'],
    ['Can two mats fit in my apartment?', 'Lay out two towels the size of mats. Both people need room to reach sideways. A second person adds the published extra fee.'],
    ['Do I need a building gym?', 'No. A living-room floor is enough if furniture can move.'],
    ['Who teaches mat Pilates in Jakarta?', 'Putri coaches Pilates and teaches in English. The written quote names the instructor.'],
    ['What should I send for a tower visit?', 'Send the building, the tower, the visitor-pass rule and a two-hour window in WIB.'],
    ['How do I book mat Pilates in Jakarta?', 'Send Jakarta, the neighbourhood, mat Pilates, a two-hour window in WIB and the headcount on WhatsApp +62 811-3803-488.'],
  ],
  'bali/boxing-fitness': [
    ['Can I book boxing fitness at my Bali villa?', 'Yes, after a space check. The session is pad-only work for one guest. There is no sparring.'],
    ['What space does villa boxing need?', 'A dry floor of about three metres by three metres, ceiling height for arm work, and neighbour-aware noise.'],
    ['Can a partner join boxing?', 'No. Boxing stays one guest.'],
    ['Do I need pads?', 'No. The coach brings pads.'],
    ['Which Bali areas include travel?', 'Canggu, Seminyak, Sanur and Ubud. Other areas are on request.'],
    ['How do I book boxing fitness in Bali?', 'Send Bali, the area, boxing fitness, a two-hour window and one person on WhatsApp +62 811-3803-488. Describe the room.'],
  ],
  'jakarta/boxing-fitness': [
    ['Can I book boxing fitness at home in Jakarta?', 'Yes, after a space and noise check. The session is pad-only work for one person. There is no sparring.'],
    ['Will pad work disturb neighbours?', 'It can. Name thin walls and building quiet hours on the first message.'],
    ['Can two people book boxing together?', 'No. Boxing stays one person.'],
    ['Do I need pads?', 'No. The coach brings pads.'],
    ['Which Jakarta areas are in-zone?', 'South and Central Jakarta. North, West and East Jakarta are available by request.'],
    ['How do I book boxing fitness in Jakarta?', 'Send Jakarta, the neighbourhood, boxing fitness, a two-hour window in WIB and one person on WhatsApp +62 811-3803-488.'],
  ],
  'bali/guided-meditation': [
    ['Can I book guided meditation at my Bali villa?', 'Yes. An instructor comes to a quiet room. One or two people can sit. This is not therapy.'],
    ['What room works for villa meditation?', 'A quiet room with a door that can close. Midday villas can be noisy.'],
    ['Can two people sit together?', 'Yes. A second person adds the published extra fee.'],
    ['Is this a therapy session?', 'No. For clinical support, please see a licensed professional.'],
    ['Which Bali areas include travel?', 'Canggu, Seminyak, Sanur and Ubud. Other areas are on request.'],
    ['How do I book guided meditation in Bali?', 'Send Bali, the area, guided meditation, a two-hour window and one or two people on WhatsApp +62 811-3803-488.'],
  ],
  'jakarta/guided-meditation': [
    ['Can I book guided meditation at home in Jakarta?', 'Yes. An instructor comes to a quiet room. One or two people can sit. This is not therapy.'],
    ['What if my apartment shares walls?', 'Name renovation noise and neighbour noise before the quote. A door that closes helps.'],
    ['Can two people sit together?', 'Yes. A second person adds the published extra fee if both can sit comfortably.'],
    ['Is this a therapy session?', 'No. For clinical support, please see a licensed professional.'],
    ['Which Jakarta areas are in-zone?', 'South and Central Jakarta. North, West and East Jakarta are available by request.'],
    ['How do I book guided meditation in Jakarta?', 'Send Jakarta, the neighbourhood, guided meditation, a two-hour window in WIB and one or two people on WhatsApp +62 811-3803-488.'],
  ],
}
