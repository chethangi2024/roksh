/**
 * Events Archive & Status Utilities
 *
 * Uses the Asia/Kolkata timezone so events automatically move from
 * "upcoming" to "past" once their event date has passed in IST.
 * Event detail pages remain permanently accessible regardless of status.
 */

export function getTodayIST() {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());
}

/**
 * Returns 'upcoming' if event.isoDate >= today in Asia/Kolkata, else 'past'.
 */
export function getEventStatus(event) {
  return event.isoDate >= getTodayIST() ? 'upcoming' : 'past';
}

export const EVENTS = [
  {
    id: 'pawspalooza-2027',
    slug: 'pawspalooza-2027',
    title: 'Pawspalooza 2027',
    tagline: 'A Celebration of Dogs, People & Community',
    isoDate: '2027-01-10',
    displayDate: 'Sunday, 10 January 2027',
    time: '4:00 PM – 9:00 PM',
    venueShort: 'Gopalan Signature Mall, Old Madras Road, Bengaluru',
    venueFull: 'Front of Promenade, Gopalan Signature Mall, Old Madras Road, Bengaluru – 560093.',
    hostedBy: 'Gopalan Signature Mall',
    organisedBy: 'ROKSH Samsthe Foundation',
    communityPartner: 'Rotary Bengaluru Malhar',
    registrationUrl: 'https://tally.so/r/dbxXGz',
    heroImage: '/assets/events/festival-dogs-hero.jpg',
    heroImageAlt: 'Two happy golden retriever puppies sitting on green grass scattered with orange petals',
    images: {
      fashionShow: '/assets/events/hero-bandana-dog.jpg',
      fashionShowAlt: 'Two dogs wearing colourful bandanas and outfits outdoors',
      safety: '/assets/events/community-dogs-run.jpg',
      safetyAlt: 'Happy dog wearing a harness and leash outdoors on a trail',
      awards: '/assets/events/happy-owner-dog.jpg',
      awardsAlt: 'Smiling brown and white dog sitting outdoors in warm sunlight',
      community: '/assets/events/happy-puppy-grass.jpg',
      communityAlt: 'Cheerful puppy wearing a pastel collar resting indoors',
    },
    pricing: {
      earlyBird: {
        label: 'Early Bird',
        amount: 349,
        note: 'First 25 registrations',
      },
      regular: {
        label: 'Regular Registration',
        amount: 499,
        note: 'Standard entry fee',
      },
      perDogNote: 'Both prices are per dog. Each additional dog requires a separate registration and payment.',
    },
    participantBenefits: [
      'A goodie bag for every registered dog.',
      'A participation certificate for every registered dog.',
    ],
    mainPrizes: [
      'First Prize',
      'Second Prize',
      'Third Prize',
    ],
    mainPrizeNote: 'First, second and third prize winners receive trophies and certificates.',
    competitionCategories: [
      {
        title: 'Best Bond – Pet & Parent',
        description: 'Show how special your bond is through a cute activity together.',
        accent: 'coral',
      },
      {
        title: 'Best Dressed Pet',
        description: 'The most stylish and adorable outfit.',
        accent: 'amber',
      },
      {
        title: 'Best Walk',
        description: "Show off your pet's cutest and most confident walk.",
        accent: 'teal',
      },
      {
        title: 'Best Trick',
        description: "Perform your pet's favourite trick.",
        accent: 'sky',
      },
      {
        title: 'Best Dance with Your Pet',
        description: 'A fun little dance performance together.',
        accent: 'coral',
      },
      {
        title: 'Most Obedient Pet',
        description: 'Show how well your pet follows simple commands.',
        accent: 'green',
      },
      {
        title: 'Audience Favourite',
        description: "The dog who wins everyone's hearts.",
        accent: 'amber',
      },
    ],
    specialRecognitionAwards: [
      {
        title: 'Animal Rescuer',
        count: '2 awards',
        description: null,
        accent: 'coral',
      },
      {
        title: 'Rescue Supporter (Transportation)',
        count: '2 awards',
        description: null,
        accent: 'teal',
      },
      {
        title: 'Compassionate Veterinarian',
        count: '1 award',
        description: null,
        accent: 'sky',
      },
      {
        title: 'Unconditional Indie Adoption',
        count: '1 award',
        description: 'For individuals or families who adopt Indie dogs without any preferences.',
        accent: 'green',
      },
      {
        title: 'Community Animal Feeder',
        count: '1 award',
        description: null,
        accent: 'amber',
      },
    ],
    safetyNote: "Participants must bring their dogs' vaccination records.",
    tallyFormCollects: [
      'Pet parent details',
      'Dog profile',
      'Vaccination and health information',
      'Behaviour and socialisation information',
      'Recent dog photograph (maximum 10 MB)',
      'Latest vaccination record (maximum 10 MB)',
    ],
    shortDescription:
      'A joyful community dog festival featuring a Fashion Show Competition, participant goodie bags, and Special Recognition Awards celebrating Bengaluru’s animal welfare champions.',
  },
];

export function getEventBySlug(slug) {
  return EVENTS.find((event) => event.slug === slug) || null;
}

export function getGroupedEvents() {
  const upcoming = [];
  const past = [];

  for (const event of EVENTS) {
    if (getEventStatus(event) === 'upcoming') {
      upcoming.push(event);
    } else {
      past.push(event);
    }
  }

  upcoming.sort((a, b) => a.isoDate.localeCompare(b.isoDate));
  past.sort((a, b) => b.isoDate.localeCompare(a.isoDate));

  return { upcoming, past };
}
