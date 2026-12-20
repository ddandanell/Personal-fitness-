import { formatPrice, PRICING } from './pricing'

const secondPersonFee = formatPrice(PRICING.secondPersonPerSession)

export type JakartaGuide = {
  service: 'personal-training' | 'private-yoga' | 'mat-pilates' | 'mobility-coaching'
  title: string
  paragraphs: string[]
  questions: [string, string][]
}

const guides: Record<string, JakartaGuide> = {
  'jakarta': {
    service: 'personal-training',
    title: "Which booking fits your week?",
    paragraphs: [
      "Start with the people who will actually train. If you want feedback on your own lifts, choose private strength training. For two people learning together, private yoga allows a second adult for a fee. When three or more friends want to exercise together on a particular date, ask about a group session and tell us how much space everyone will have.",
      "A private pack covers 3, 5 or 10 visits. To picture the smallest pack, pick three dates you could keep even on a busy week. A Monday at home in Menteng, a Thursday in an SCBD office and a Sunday with friends are three different requests. If you want a repeatable home routine, start with the same address and one clear goal for all three visits.",
    ],
    questions: [
      [
        "Where in Jakarta is travel included?",
        "Travel is included for accepted addresses in South and Central Jakarta. We check North, West and East Jakarta individually. Choose the neighbourhood where the session will take place so we can check the correct route before quoting.",
      ],
      [
        "Can I start with three visits if my schedule changes each week?",
        "Yes. Send three possible dates, your earliest start and latest finish on each day. We check the dates together. Look for the agreed times and validity period in your written quote before prepaying the pack.",
      ],
      [
        "What can I book if my building has no gym?",
        "With a clear floor you can ask for private yoga, mat Pilates, mobility or strength training using what you have at home. If you want a dance session, describe the space available for side steps and any noise limits.",
      ],
      [
        "Should I book my Jakarta office team through the home form?",
        "Use the corporate enquiry for an office programme. Tell us the team size, venue and how often you want to meet. For friends getting together at one home, select the group option on the booking form.",
      ],
      [
        "What time zone should I use when I message you?",
        "Use Jakarta time (WIB) for your preferred start and finish. Our team replies from 07:00 to 19:00 WIB, which is 08:00 to 20:00 in Bali. The reply window is separate from instructor availability.",
      ],
    ],
  },
  'south-jakarta': {
    service: 'personal-training',
    title: "A strength plan you can repeat at home",
    paragraphs: [
      "Think about where you want to practise between visits. If you live in Kemang and work in SCBD, the weights in your office gym may be of little use on a Saturday morning at home. List the weights you actually have, including the lightest pair, and whether you can leave a mat down. That gives your trainer a starting point for the first visit.",
      "For a three-visit pack, you could ask to learn a squat and a hip hinge, practise both with the equipment in your home, then put them together in a short routine you can explain back to the trainer. A useful measure of progress is whether you know which weight to pick and when to pause without waiting for a prompt. Tell us if that is the skill you want to take away.",
    ],
    questions: [
      [
        "Can I divide a South Jakarta pack between Kemang and Senopati?",
        "List each proposed date beside its address. We check each trip and both sets of access rules before agreeing to a split. Keeping one home as the base can make it easier to repeat the same exercises.",
      ],
      [
        "Does included travel cover both houses and apartments in Jakarta Selatan?",
        "Yes, for addresses we accept in the South Jakarta service area. Permission to use a residential gym is a separate question for the building. Your written offer identifies where the instructor will meet you.",
      ],
      [
        "I live in Cilandak but work in SCBD. Which area should I choose?",
        "Choose Cilandak if you want to train at home. Pick SCBD only for a session at a residence there. An employer booking a class for colleagues should use the corporate option.",
      ],
      [
        "Do I need a bench or a rack for home strength training?",
        "You can start by describing the free floor area and any dumbbells or bands you own. Ask for a plan you can practise with those items. Confirm anything else the instructor needs to bring before paying.",
      ],
      [
        "Can my partner join partway through my programme?",
        `Tell us which visits you want to share. For private yoga and strength training, a second adult adds ${secondPersonFee} per shared visit. We check the room and list the people joining on each date in your quote.`,
      ],
    ],
  },
  'central-jakarta': {
    service: 'mat-pilates',
    title: "How to fit three visits into a Central Jakarta stay",
    paragraphs: [
      "Work backwards from check-out. At a serviced residence near Thamrin, a final appointment on departure morning may compete with packing and the room inspection. Put the last visit on the previous evening if that gives you more time. For a longer stay in Menteng, choose the room you can use every week, even when other people are at home.",
      "One option for a short stay is a mat Pilates pack. Use the first visit to learn how to set up on the floor, the second to practise a small sequence with fewer prompts and the third to build a version you can remember on your travels. If you expect to continue in a smaller Gondangdia apartment, tell the instructor how much space you will have there.",
    ],
    questions: [
      [
        "Can I book in Jakarta Pusat before I know my apartment number?",
        "Start with the property name, neighbourhood and stay dates. Ask reception about external instructors now. We can discuss formats while you wait for your room assignment and confirm the final meeting details privately.",
      ],
      [
        "How do I choose between Menteng, Gondangdia and Thamrin on the form?",
        "Use the neighbourhood in the residence address. If the property describes itself using two nearby areas, select Central Jakarta and put the full building name in your note so we can confirm the right entrance.",
      ],
      [
        "Can an instructor use the wellness floor at my serviced residence?",
        "Ask whether a visiting professional can teach there and whether you can reserve a private space. A guest pass alone may only let the instructor into the lobby. A suitable private room is another option.",
      ],
      [
        "Can two colleagues staying in the same building take yoga together?",
        "Two adults can share private yoga. The second adult costs extra. Agree on one permitted room, check that each mat has enough space and send the dates both people can attend. Three or more participants need the group format.",
      ],
      [
        "What if my work trip moves by a day?",
        "Contact us as soon as your itinerary changes. You can reschedule free up to 24 hours before a session if another time is available. Inside 24 hours the session is charged. Check the pack expiry against your departure date.",
      ],
    ],
  },
  'menteng': {
    service: 'private-yoga',
    title: "From a walk near Taman Suropati to yoga at home",
    paragraphs: [
      "If a walk around Taman Suropati is already part of your morning, use it to decide when to book. Time the walk back to your front door, allow a few minutes to settle in and choose a start you can keep. Give the house entrance as the meeting point. The park is a useful landmark for directions.",
      "For a couple learning yoga, a useful first goal is finding a pace both people enjoy. One person might want careful explanations of standing poses while the other prefers a flowing sequence. Ask the teacher to introduce a shared starting position, show each person a variation and bring you back together for the next transition. Over three visits you can build a short sequence that works for both of you.",
    ],
    questions: [
      [
        "Can I arrange the session in my Menteng courtyard?",
        "Describe the surface, shade and privacy, and offer a dry room in the house as a backup. We check the proposed space with the instructor. Having a room ready also avoids losing time if it rains.",
      ],
      [
        "Our gate is on a different street from the postal address. What should I send?",
        "Send the street visitors should approach from, a simple gate description and who will answer. Keep entry codes and identity documents out of the booking message. Your household can manage access directly.",
      ],
      [
        "Can we use the same yoga pack if one of us is a beginner?",
        "Yes, tell us that you want to practise as a pair and describe both experience levels. We can check for a teacher who can give separate options within one shared practice.",
      ],
      [
        "Can we ask for an English speaking yoga teacher in Menteng?",
        "Mention your preferred language when you send the dates. If you want the instructor to demonstrate before giving spoken cues, include that too. We confirm the instructor for your appointments in writing.",
      ],
      [
        "What if I want strength work on weekdays and yoga with my partner at weekends?",
        "Send two lines with the different activities, dates and headcounts. We will confirm which visits can be combined in your plan and how each is priced before you decide.",
      ],
    ],
  },
  'senopati': {
    service: 'mat-pilates',
    title: "A quiet Pilates routine for an upstairs apartment",
    paragraphs: [
      "If your building limits early morning noise, ask for a mat routine with no jumping or equipment drops. Start by unrolling your mat where you expect to practise. Check whether you can extend an arm to each side without meeting a coffee table, open balcony door or the edge of the sofa. The instructor also needs a spot from which to demonstrate.",
      "For three mornings in the same apartment, you might ask to work on control rather than speed. Learn the setup for a few floor movements, practise moving between them quietly and finish the pack by running through the order yourself. Mention whether you have a mat that stays flat on your floor. If you need one supplied, have that listed on the quote.",
    ],
    questions: [
      [
        "Can reception register my instructor for the whole Senopati pack?",
        "That depends on the tower. Ask whether registration covers a series or expires after each visit. We can confirm the instructor’s name for the agreed dates so you can follow your building’s process.",
      ],
      [
        "Can I request Pilates without booking the apartment gym?",
        "Yes. Mat Pilates uses floor space in an approved room. You do not need a reformer. A quiet part of your apartment can work even if the fitness floor is restricted to residents.",
      ],
      [
        "How early should I book if I leave for work at 08:30 WIB?",
        "Tell us when you need to be finished, allowing for your shower and departure. Include the earliest time reception admits visitors. We check whether the full session fits between those two limits.",
      ],
      [
        "What if my building only allows its own trainers in the gym?",
        "Check whether visiting instructors may teach in private units. If permitted, request an apartment session and describe your available floor area. We will only agree to a setting the building allows.",
      ],
      [
        "Can my neighbour join my mat Pilates pack?",
        `Tell us which dates you would share and where both mats would go. A second person adds ${secondPersonFee} for each shared Pilates visit. Ask reception whether both residents can use the proposed space with an outside instructor.`,
      ],
    ],
  },
  'kelapa-gading': {
    service: 'personal-training',
    title: "Choose a start time you can make after the LRT",
    paragraphs: [
      "If you come home via Boulevard Utara or Boulevard Selatan, the time you step off the train is only part of the trip. On an ordinary weekday, note when you actually get through your front door. Add time to change and move the table, then use that as your earliest start. Offer a weekend alternative if only one evening works.",
      "A compact strength session can be designed around a pair of dumbbells already in your apartment. Tell the instructor whether the weights are fixed or adjustable. With fixed weights, you can ask to practise how to vary the pace of a movement and keep a record of repetitions. With adjustable weights, use one visit to learn how to choose a load for different exercises.",
    ],
    questions: [
      [
        "Is Kelapa Gading covered by the standard South Jakarta offer?",
        "Kelapa Gading is in North Jakarta and available by request. We check your address, the proposed hours and instructor availability, then give you a total for the visits we can deliver.",
      ],
      [
        "Is a landmark near Mall Kelapa Gading enough for a booking?",
        "It helps us place the neighbourhood. For an apartment we also need the residence name and visitor lobby. For a house, include the estate name and gate where a guest can enter.",
      ],
      [
        "Can I offer a weekday evening and a Sunday morning as alternatives?",
        "Yes. Tell us if you could attend either time or if you need both every week. Those are different scheduling requests, especially when we are checking several visits in advance.",
      ],
      [
        "Can I train with a friend who lives in a neighbouring cluster?",
        "Choose one host address and tell us there are two adults. If you alternate homes, each trip needs its own check. We can compare private yoga for two with a quote for shared strength coaching.",
      ],
      [
        "We have four adults in the house. Which option should we book?",
        "Use the group option and list the activity, room and number joining. Four people doing mobility work need different clearance from four doing a dance class. Describe how much floor space is clear once furniture is moved.",
      ],
    ],
  },
  'cilandak': {
    service: 'personal-training',
    title: "Two ways to plan around Fatmawati",
    paragraphs: [
      "If you take the MRT from Fatmawati, work back from the time you need to leave the house. Allow time to get ready after training. If that leaves too little space before work, consider a later appointment on a day you work from home. When school drop-off determines your start, use your usual return time on a busy day.",
      "A parent getting back into training might want to learn a few movements they can practise in the same room between appointments. You could use the first visit for a squat and a row, the second to learn how to change the difficulty with your available equipment and the third to practise the full sequence while the trainer observes. Explain what you have already tried and what you would like to do independently.",
    ],
    questions: [
      [
        "Can I alternate early and late mornings in a Cilandak pack?",
        "Yes, you can request different starts. List the dates you leave for work and the dates you are home after drop-off. We check each window before putting a schedule in writing.",
      ],
      [
        "Does a home near Fatmawati qualify for included travel?",
        "Standard travel is included for a confirmed Cilandak address. Send the street or complex so we can place the entrance correctly. A station name alone can describe several routes.",
      ],
      [
        "Can the instructor work with equipment in my carport?",
        "Describe the surface, clearance and whether vehicles will need to come through. A sheltered, private room inside is a useful alternative. We will confirm where the session can take place before agreeing to the setup.",
      ],
      [
        "Can I book the same trainer for all three mornings?",
        "Request continuity when you send the dates. If you have some flexibility, tell us whether the same instructor or a specific time matters more. We confirm the name for each visit on the quote.",
      ],
      [
        "What should I do if a school event clashes with a booked visit?",
        "Contact us as soon as the date changes. Moving a session is free up to 24 hours beforehand if another slot is available. A session changed inside that window is charged.",
      ],
    ],
  },
  'thamrin': {
    service: 'mobility-coaching',
    title: "Planning around Bundaran HI on Sunday",
    paragraphs: [
      "If you live along the Sudirman and Thamrin corridor, check the current Car Free Day arrangements before proposing a Sunday morning. Ask reception which entrance remains accessible to visitors and whether the usual vehicle drop-off changes. Give us the residential lobby name even if the property shares an address with a hotel or shopping centre.",
      "If you enjoy walking the route first, propose a home appointment after you expect to be back upstairs. A mobility pack could focus on movements you can repeat in a hotel room or apartment. Ask for a standing version for travel days and a floor version for home. At the next visit, tell the instructor which movements were easy to remember and which needed another demonstration.",
    ],
    questions: [
      [
        "Can I book near Bundaran HI while Car Free Day is on?",
        "Send the date and any access advice from your building. We check whether the instructor can reach the residential entrance in time. A later Sunday window gives us a second option if the approach changes.",
      ],
      [
        "My apartment and hotel share a complex. Where should the instructor go?",
        "Give us the name above the residence entrance, which reception desk handles visitors and whether you have to meet the instructor there. The hotel’s main entrance may lead to a different lift bank.",
      ],
      [
        "Can I book mobility coaching in a business hotel on Thamrin?",
        "Check that the hotel permits an outside instructor in your chosen private space. Share the dates and room setup. If the property has a restricted gym, ask about using a suitable room in your accommodation.",
      ],
      [
        "What if I have only two free evenings during my stay?",
        "Private packs start at three visits. Consider whether an arrival afternoon or a morning could genuinely work as the third. If you are organising a class for three or more people, ask about a group booking instead.",
      ],
      [
        "Can you plan a session that ends before a client meeting?",
        "Give us the time you must be finished in WIB and allow for your lift, shower and walk to the meeting. We'll check a full appointment within the remaining window before quoting.",
      ],
    ],
  },
  'pik': {
    service: 'private-yoga',
    title: "Check the estate before choosing the date",
    paragraphs: [
      "PIK and PIK 2 can appear side by side in a property search. They are different destinations for a home visit. PIK 2 includes addresses in Kosambi, Tangerang Regency. Send the municipality on the address, estate name and visitor gate. A request for a property outside North Jakarta needs its own review, even if the development name sounds familiar.",
      "For a weekend gathering at a house, count who wants to practise and choose a room before choosing yoga. Two adults could share a private pack across several dates. If six friends will be together once, ask for a group session instead. Try laying out six mat spaces with a clear path for the instructor. A covered room gives you an alternative if a terrace is wet or windy.",
    ],
    questions: [
      [
        "Does a quote for PIK also cover a house in PIK 2?",
        "No. We check the two addresses separately. Tell us the estate and municipality before making plans around a particular instructor. We may be unable to offer the requested time or location.",
      ],
      [
        "What do you need for a gated property in Pantai Indah Kapuk?",
        "Name the gate used by visitors and give the estate, block and street. Confirm how the host registers a guest and where the instructor can stop. Please handle access codes directly with security.",
      ],
      [
        "Can we do yoga on a pool terrace in PIK?",
        "We need a dry, level area with enough clearance from the water and room for the instructor. Describe a sheltered alternative as well. The instructor must agree the setting before class.",
      ],
      [
        "Do we need to buy six individual packs for a family gathering?",
        "For six adults practising together, request one group quote for that date. Include the activity, group size and venue. Ask which mats you need to supply and what the instructor will bring.",
      ],
      [
        "How do we compare two possible homes for the same weekend?",
        "Send the two locations as alternatives and say who would host at each. We can check which venue and time are feasible. The written offer will specify the chosen address and total.",
      ],
    ],
  },
  'kemang': {
    service: 'personal-training',
    title: "Make one corner of your home work for training",
    paragraphs: [
      "A house off Jalan Kemang Raya might have a large open living area that doubles as the route to the kitchen. Before you choose that room, spend a few minutes noticing who crosses it at your preferred hour. A smaller room with a door may work better for a routine involving weights. Keep a place for equipment outside the walking path.",
      "For a beginner with two dumbbells, a useful three-visit goal is learning how to put together a short strength session. Start with a movement you find confusing, such as bending at the hips while keeping the weights close. Next time, ask the trainer to watch you set up without help. By the last visit, practise choosing a manageable load and recording what you did so you can repeat it.",
    ],
    questions: [
      [
        "Can a trainer come to a house down a lane off Kemang Raya?",
        "Share the lane name and a description of the turn into your property. If a car cannot reach the gate, let us know where visitors usually stop so the instructor can plan what to carry.",
      ],
      [
        "I have a dog and an open living room. Can we train there?",
        "Choose a spot where your dog can stay away from moving feet and equipment for the full session. Tell us about the gate and where you will meet the instructor so arrival is simple too.",
      ],
      [
        "What should I tell you about the dumbbells I have at home?",
        "List the weight on each one, whether they form a pair and whether the weight can be adjusted. Mention any bench or mat you want to use. The trainer can then plan what to assess on arrival.",
      ],
      [
        "Can I request a quieter routine while someone works upstairs?",
        "Yes. Ask for controlled strength work without jumps or dropping weights. Note whether the person is on calls at the same time so the instructor knows how much spoken coaching will work.",
      ],
      [
        "Can a Kemang household book a group class in the garden?",
        "For three or more participants, send the headcount and activity. Check for a level surface and an indoor alternative large enough for everyone. We will confirm the venue and equipment in the group quote.",
      ],
    ],
  },
  'scbd': {
    service: 'personal-training',
    title: "Plan backwards from your first meeting",
    paragraphs: [
      "If you live near Istora and walk to an office in SCBD, try this before choosing an early appointment. Start with your meeting time, subtract your walk and lift journey, then allow time to change. The remaining time tells you when training needs to end. Check when the residential desk admits outside instructors. Those two times define a useful window.",
      "For someone who spends part of the week travelling, three coached visits can help build two versions of the same routine. Practise one with dumbbells in the permitted gym and one using the space in your apartment. Use the third visit to rehearse the version you will take on a trip. Tell us in advance if you want to use more than one room so permissions are clear.",
    ],
    questions: [
      [
        "Can I book a trainer for my SCBD residence and a class for my team?",
        "Yes, send the home request with your residential address. Make a separate corporate enquiry for the office with the team size and available room. Different people may need to authorise access at each venue.",
      ],
      [
        "Which entrance should I give if I live above a commercial complex?",
        "Name the residence tower and its visitor lobby, even if the office entrance is closer to Istora. Say whether you need to collect the instructor from reception or can arrange a lift pass beforehand.",
      ],
      [
        "My first call is at 09:00 WIB. Can we finish by 08:15?",
        "Give 08:15 as your latest finish and include the earliest time the instructor may enter. We can check the full visit against that interval and propose another day if the building opens too late.",
      ],
      [
        "Is a residents’ fitness centre suitable for private coaching?",
        "Only if management permits visiting instructors and the planned private use. If the room cannot be reserved, describe the space in your unit and ask for an apartment version of the workout.",
      ],
      [
        "Can I put a week between visits when I travel for work?",
        "Send your trip dates before buying the pack. We check the available appointments on either side of your trip and put the validity period in writing. A trip does not automatically extend an existing pack.",
      ],
    ],
  },
  'private-yoga': {
    service: 'private-yoga',
    title: "What to ask for in your first three yoga classes",
    paragraphs: [
      "If you are new to yoga, tell us what you want to be able to do without a video. It might be a short standing sequence before work or a slower evening practice with your partner. For a first class in a Menteng house, ask the teacher to demonstrate a few positions, explain how to get in and out of each one and leave time for questions.",
      "At the second visit, try linking those movements at a comfortable pace. If one of you has more experience, ask for two versions of the same sequence. On the third visit, practise from memory and ask for feedback on the points where you hesitate. In a compact Senopati apartment, plan the sequence around the floor you can reliably keep clear each morning.",
    ],
    questions: [
      [
        "How much does private yoga in Jakarta cost for two adults?",
        `Start with the price for one adult in your chosen yoga pack. Add ${secondPersonFee} for each visit you attend together. Tell us which dates you will share so we can confirm the full total, including any agreed travel and equipment costs, before you pay.`,
      ],
      [
        "Can I book a teacher if I have never taken a yoga class?",
        "Yes. Mention that it is your first class, the language you prefer and whether you learn best by watching or listening. A short list of movements you want explained is enough to start.",
      ],
      [
        "Should we buy mats before the instructor visits our apartment?",
        "First tell us how many mats you have. Ask whether the instructor can supply anything missing and check the answer on the quote. Lay out the available mats and allow room for both people to reach sideways.",
      ],
      [
        "Can three friends share a private yoga pack in Jakarta?",
        "For three or more people practising together, choose the group option. Send your headcount, date and room size. If the class is for colleagues at work, use the corporate enquiry so the office setup is included.",
      ],
      [
        "Can the same yoga teacher come back every week?",
        "Request the same teacher across your preferred dates and tell us if the day can change. We check instructor availability and confirm the agreed schedule in writing. North, West and East Jakarta need an address check as well.",
      ],
    ],
  },
  'north-jakarta': {
    service: 'mat-pilates',
    title: "One household, two possible meeting places",
    paragraphs: [
      "When a family splits its time between a house in Pluit and an apartment in Kelapa Gading, choose the location where everyone can attend most easily. Compare the rooms at the time you actually plan to meet. A large lounge that fills up at breakfast may leave less usable floor than a smaller room later in the morning.",
      "For mat Pilates, check how many people can lie down, extend their arms and see a demonstration at the same time. If the session is for one adult building a regular practice, ask for three dates at the same home. A family wanting to learn together on one weekend can ask for a group quote. Tell us if one venue is a backup so we check the right timetable.",
    ],
    questions: [
      [
        "Which parts of North Jakarta can I ask about?",
        "We take requests for Kelapa Gading, Sunter, Pluit and Pantai Indah Kapuk. For another Jakarta Utara address, send the neighbourhood and proposed time. We check whether an instructor can reach you before offering a booking.",
      ],
      [
        "Does a confirmed appointment in Sunter mean the same time is free in Pluit?",
        "Each route is checked separately. If you are moving between homes, identify which visits belong to each address. We will let you know which dates can be offered and whether the same instructor is available.",
      ],
      [
        "How do I compare a private pack and a group quote in North Jakarta?",
        "Compare the number of visits and people included as well as the total. A five-visit private pack for one person and a class for five people on one date serve different needs. Ask for equipment and travel arrangements in writing.",
      ],
      [
        "Can we have one instructor for several apartments in our building?",
        "For separate appointments, send the number of households and proposed sequence of times. Each booking needs its own room, headcount and access arrangements. For one shared class, choose a private space everyone may use.",
      ],
      [
        "What happens if nobody can reach my home at the requested hour?",
        "We can check another window or tell you if the request cannot be covered. Wait for a confirmed plan before reserving a paid room or arranging other people’s travel around the class.",
      ],
    ],
  },
  'east-jakarta': {
    service: 'mobility-coaching',
    title: "A home routine to complement your regular walks",
    paragraphs: [
      "If you already walk around Rawamangun or cycle near the Velodrome, think about the part of your routine you still need help with. You may want to understand how to warm up before heading out, or learn a few movements you can repeat at home on rainy days. Explain that goal in your request so the instructor knows what you want to practise.",
      "For a three-visit mobility pack, ask to learn a short standing sequence first. Try it between visits and make a note of the movements you forget. Use the second visit to refine those details and the third to practise the whole sequence in the room you use most often. A family member who wants to join should be included in the participant count from the start.",
    ],
    questions: [
      [
        "Can I book near the Velodrome or Pulomas LRT station?",
        "Use the station as a landmark, then tell us where the private session would happen. We check the actual house or apartment in East Jakarta. A station or sports venue is not an agreed meeting space for a class.",
      ],
      [
        "Should I choose mobility or strength training to go with my cycling?",
        "Choose mobility if you want coaching on a movement routine you can repeat before or after a ride. Choose strength if your goal is learning resistance exercises and how to progress them. Tell us what equipment you have at home.",
      ],
      [
        "Can two adults train while the rest of the family is at home?",
        "Yes, provided the training space stays clear and private. Tell us which two adults are joining and which activity you prefer. A yoga request for two and a shared strength request can have different prices.",
      ],
      [
        "Can we reserve a weekly time in Jakarta Timur before buying a pack?",
        "Send the weekday and a second workable option. We check the series against travel and the instructor’s diary. Review the dates, total and validity period in your written offer before committing.",
      ],
      [
        "What if our family wants a dance class instead of floor exercises?",
        "For a group class, describe how many people can move sideways without crossing into the next person’s space. Check music and noise rules first. We can then review whether the activity will work at that address.",
      ],
    ],
  },
  'kebon-jeruk': {
    service: 'mat-pilates',
    title: "From a home office to a Pilates space",
    paragraphs: [
      "For a home off Jalan Panjang, the time you finish a call may be the same time you need to meet the instructor at the gate. Try resetting the room once before choosing a start. Roll the chair away, move charging cables out of the path and lay a mat down where you can see the instructor without turning towards a screen.",
      "If the room only works with the desk pushed aside, choose days when you can leave it that way for an hour. A useful goal for a first Pilates pack is to learn a short floor sequence, recognise when you rush a transition and practise the sequence again with fewer cues. Tell the instructor if you want a version you can use on days when the desk stays in place.",
    ],
    questions: [
      [
        "Do you visit houses as well as apartments in Kebon Jeruk?",
        "We consider both by request. If the property is off Jalan Panjang, include the access street or entrance used by visitors. We will check the trip and confirm whether the instructor can meet you at the proposed time.",
      ],
      [
        "Can a home office double as the room for mat Pilates?",
        "Yes, if your mat lies flat and there is room to extend your limbs and see the instructor. Check that the chair cannot roll into the exercise space and that the door can open freely.",
      ],
      [
        "What if I only have a one-hour gap between calls?",
        "Give the time the room becomes available and the time you need it back. Include time for greeting the instructor and moving furniture. If the class fills the entire gap, a slightly earlier or later appointment may be more practical.",
      ],
      [
        "Can I request sessions only on days I work from home?",
        "Yes. Send the next three dates you expect to work remotely, even if the weekdays differ. If your office rota changes, check the rescheduling terms and pack validity before you commit.",
      ],
      [
        "Will I get a separate charge for travel from another part of Jakarta?",
        "Kebon Jeruk is in the West Jakarta request area. Ask for the complete total for your address, including any agreed travel or access costs. We confirm the amount before you decide whether to book.",
      ],
    ],
  },
  'gondangdia': {
    service: 'private-yoga',
    title: "Try the two-mat layout before you book",
    paragraphs: [
      "If your Gondangdia living room is long and narrow, placing two mats side by side may leave little space at the edges. Try staggering them so one person stands slightly farther forward. Check the space around both sets of hands, whether the door still opens and whether each person can see where the teacher will stand. A mat fitting on the floor is only the first check.",
      "For a first pack, ask to learn a sequence that stays close to the mat. Try the layout with the teacher on the first visit, practise moving between positions on the second and use the final visit to repeat the parts you found hard to remember. If only one mat fits comfortably, tell us before we quote for two people.",
    ],
    questions: [
      [
        "Should I select Gondangdia or Menteng if both appear in my address?",
        "Gondangdia is part of the Menteng district in Central Jakarta. Select Gondangdia when that is the neighbourhood on your address and include the residence name so we can identify the correct entrance.",
      ],
      [
        "Can a teacher guide two people if the mats face different ways?",
        "Describe the layout before booking. Each person needs to see or hear the teacher and move without colliding. We can discuss a staggered setup, a different room or a plan for one participant at a time.",
      ],
      [
        "What if visitors need to use the stairs in my building?",
        "Mention the floor, where the stairs begin and how far visitors walk from the entrance. This helps the instructor plan what to bring. Confirm whether you already have mats so the equipment list is clear.",
      ],
      [
        "Would meditation work better if the room is too small for yoga?",
        "If your aim is a quiet guided practice and you can sit comfortably, ask about meditation. If your aim is to learn yoga movements, a larger private room or a solo practice may fit that goal better.",
      ],
      [
        "Can we schedule around noise from the street or nearby work?",
        "Tell us which part of the day is usually quieter inside your home. Give a second window in case the first is unavailable. If you prefer more visual demonstrations, include that in the teacher request.",
      ],
    ],
  },
}

export function jakartaGuide(slug: string): JakartaGuide | undefined {
  return Object.hasOwn(guides, slug) ? guides[slug] : undefined
}
