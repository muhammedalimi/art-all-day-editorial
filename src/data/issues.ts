


import sixsiblings from '../assets/sixsiblings.png'
import benCover from '../assets/ben-cover.png'
import slawnCover from '../assets/slawn-cover.png'
import julesCover from '../assets/jules-cover.png'
import okerekeCover from '../assets/okereke-cover.png'
import sophiaCover from '../assets/sophia-cover.png'
import waCover from '../assets/wa-cover.png'
import bluCover from '../assets/blu-cover.png'

import oyeleye5 from '../assets/oyeleye5.png'
import okadaMan from '../assets/okadaMan.png'
import krystalCover from '../assets/krystalCover.png'
import romeoCover from '../assets/romeoCover.png'
// import gallen2 from '../assets/gallen2.webp'
import gallenCover from '../assets/gallenCover.png'
import judeCover from '../assets/judeCover.png'
import whyArtCover from '../assets/whyArtCover.png'

import melissaCover from '../assets/melissaCover.png'
import robHillCover from '../assets/robHillCover.png'



type StudioNoteTeaser = {
  title: string
  artist: string
  label: string
  status: string
  image: string
  imageAlt: string
  description: string
  quote: string
}

export type Issue = {
  slug: string
  issueNumber: number
  number: string
  title: string
  headline: string
  date: string
  status:
    | 'Current Issue'
    | 'Coming Next'
    | 'Archive'

  coverImage: string
  articleSlug?: string

  description: string
  openingStatement: string[]

  studioNoteTeaser?: StudioNoteTeaser
}

export const issues: Issue[] = [
  {
    slug: 'issue-01',

    issueNumber: 1,
    number: 'Issue 01',

    title: 'Dear God What Remains of Faith?',

    headline:
     'Ben Cowan paints faith, doubt, sacred imagery, and the uneasy space between belief and contemporary life.',

    date: 'September 2026',

    status: 'Archive',
    coverImage: benCover,
    articleSlug: 'dear-god-what-remains-of-faith',

    description:
      'Issue 01 looks at Ben Cowan and the way religious imagery, memory, doubt, beauty, and contradiction move through his paintings. Sacred references sit beside contemporary anxieties, asking what remains of faith when inherited symbols no longer feel simple.',

    openingStatement: [
      'Faith rarely disappears all at once.',

      'Sometimes it remains in fragments — an image, a ritual, a memory, a symbol we no longer know exactly what to do with.',

      'In Ben Cowan’s paintings, Christian imagery is not treated as something settled or easily understood. Angels, biblical references, sacred gestures, and familiar symbols become places where belief and uncertainty meet.',

      'The work can feel reverent and questioning at the same time.',

      'Issue 01 begins there: with the possibility that faith can survive even when certainty does not.',

      'Dear God asks what remains when belief becomes complicated, when sacred imagery enters contemporary life, and when the questions begin to matter as much as the answers.',
      ],
  },

{
  slug: 'issue-02',

  issueNumber: 2,
  number: 'Issue 02',

  title: 'Living Dangerously',

  headline:
    'Slawn turns chaos, humor, provocation, and street energy into a visual language that refuses to behave.',

  date: 'September 2026',

  status: 'Archive',

  coverImage: slawnCover,

  articleSlug: 'living-dangerously',

  description:
    'Issue 02 focuses on Slawn and the unruly visual language behind his work — part painting, part performance, part provocation. Moving between Lagos, London, street culture, fashion, music, and the gallery world, his practice resists neat categories and treats irreverence as a creative position.',

  openingStatement: [
    'Slawn’s work does not enter a room quietly.',

    'The faces are exaggerated, the gestures are loud, and the paintings often seem to arrive with the energy of something made before anyone had time to ask whether it was appropriate.',

    'That refusal to behave properly around art is part of the point.',

    'From Lagos skate culture to London, from spray paint and cartoon-like faces to collaborations across music and fashion, Slawn has built a visual language that feels immediate, disruptive, and difficult to separate from the culture surrounding it.',

    'His work can look playful at first, even reckless, but beneath that surface is a sharp understanding of image, attention, branding, and what it means to make art inside a culture that moves quickly.',

    'Issue 02 looks at that tension — between chaos and control, joke and seriousness, street and studio.',

    'Living dangerously is not only an attitude in Slawn’s work.',

    'It is part of the method.',
  ],
    studioNoteTeaser: {
      title: 'Six Siblings',

      artist: 'Woolly Mo',

      label: 'Studio Note',

      status: 'Part of Issue 02',

      image: sixsiblings,

      imageAlt:
        'Six Siblings artwork',

      description:
        'An unreleased recording moving through family, memory, inheritance, survival, and six lives shaped by one history.',

      quote:
        'Six siblings, six painters, one unfinished stroke.',
    },

  },

  {
  slug: 'issue-03',

  issueNumber: 3,
  number: 'Issue 03',

  title: 'When Peace Has a History',

  headline:
    'Jules Bekuti on identity, migration, memory, and the quiet weight of belonging.',

  date: 'September 2026',

  status: 'Archive',
  coverImage: julesCover,
  articleSlug: 'when-peace-has-a-history',

  description:
    'Issue 03 looks at Jules Bekuti and the quiet emotional force of paintings shaped by identity, migration, memory, inclusion, and the desire to make art feel accessible rather than distant.',

  openingStatement: [
    'There is a kind of peace in Jules Bekuti’s paintings, but it does not feel empty.',

    'The longer you look, the more that calm begins to carry history.',

    'Behind the softness are questions of migration, Black identity, memory, inclusion, and what it means to feel seen.',

    'Issue 03 begins with that tension: the possibility that serenity is not the absence of struggle, but evidence that someone survived it.',
  ],
},

{
  slug: 'issue-04',

  issueNumber: 4,
  number: 'Issue 04',

  title: 'The Good Old Days',
  articleSlug: 'the-good-old-days',

  headline:
    'Okereke paints memory, cultural identity, and the ordinary objects through which a generation remembers Nigeria.',

  date: 'September 2026',

  status: 'Archive',
  coverImage: okerekeCover,

  description:
    'Cabin biscuits, Coke bottles, NYSC uniforms, crowded gatherings, hair, and photographs that took weeks to return — Issue 04 looks at Okereke and a Nigeria that survives through memory.',

  openingStatement: [
    'Some histories announce themselves through major events. Others sit quietly on the table.',

    'In Okereke’s paintings, Cabin biscuits, Coke bottles, hairstyles, NYSC uniforms, family photographs, and crowded gatherings become evidence of how a generation lived.',

    'The work looks backward toward a pre-digital Nigeria while asking what memory means for a generation increasingly living through screens.',

    'Issue 04 begins with a simple recognition: sometimes the things that looked most ordinary while we were living with them become the things we miss most.',
  ],
},

{
  slug: 'issue-05',

  issueNumber: 5,
  number: 'Issue 05',

  title: 'Pleasure Without Performance',
  articleSlug: 'pleasure-without-performance',

  headline:
    'Sophia Oshodin paints Black women enjoying life without performing happiness for the viewer.',

  date: 'September 2026',

  status: 'Archive',
  coverImage: sophiaCover,

  description:
    'Issue 05 looks at Sophia Oshodin’s portraits of Black women shopping, dining, smoking, resting, and occupying pleasure on their own terms. Through bold color, composed expressions, and scenes of everyday freedom, her paintings challenge the expectations placed on how women should look, behave, and express happiness.',

  openingStatement: [
    'The women in Sophia Oshodin’s paintings are enjoying life, but they are not smiling for us.',

    'They shop, dine, smoke, rest, dress boldly, and occupy their surroundings without turning their happiness into a performance for the viewer.',

    'Viewed through Oshodin’s Nigerian-British identity, these scenes also carry questions about respectability, independence, and the traditional expectations placed upon women.',

    'Issue 05 begins with a different understanding of pleasure: it does not need to look cheerful, respectable, or easily understood to be real.',
  ],
},

{
  slug: 'issue-06',

  issueNumber: 6,
  number: 'Issue 06',

  title: 'Kids Are Born Painters',
  articleSlug: 'kids-are-born-painters',

  headline:
    'What happens to the freedom to create when we learn there is a proper way to do everything?',

  date: 'September 2026',

  status: 'Archive',
  coverImage: waCover,

  description:
    'Issue 06 explores the creative freedom we begin with as children and the rules, habits, and expectations that can slowly reshape it. Through childhood memory, The Wa’s A Kid Could Do It series, and the story of Ghanaian child artist Ace-Liam Nana Sam Ankrah, the issue asks when making art stops feeling natural and starts feeling like something we need permission to do.',

  openingStatement: [
    'Before there were canvases, there were sheets of paper, crayons, blunt pencils, and coloring books.',

    'As children, we made things without asking whether they were good enough, correct enough, or even understandable to anyone else.',

    'Then came the lines, the margins, the repetition, and the growing idea that there was a proper way to do things.',

    'Issue 06 asks what happens to creativity when learning structure slowly becomes learning restraint.',
  ],
},

{
  slug: 'issue-07',

  issueNumber: 7,
  number: 'Issue 07',

  title: 'What We Carry Inside',
  articleSlug: 'What We Carry Inside',

  headline:
    'BLU The Genius paints the invisible things we carry — memory, anxiety, family, absence, and belonging.',

  date: 'September 2026',

  status: 'Archive',
  coverImage: bluCover,

  description:
    'Issue 07 looks closely at the emotional world of BLU The Genius, from his recurring blue figures to the personal histories that sit quietly behind them. Through works including Lost in a Beautiful Dream and The Perfect Family, the issue considers how memory, family, anxiety, migration, and belonging can remain present even when they are not immediately visible.',

  openingStatement: [
    'Some of the most important things we carry cannot be seen.',
        'In the work of BLU The Genius, those invisible things are given color, bodies, and somewhere to exist.',
  ],
},

  {
    slug: 'issue-08',

    issueNumber: 8,
    number: 'Issue 08',

    title: 'Black Utopia',

    headline:
      'Joshua Oyeleye and the freedom to exist without perfection.',

    date: 'October 2026',

    status: 'Archive',

    coverImage: oyeleye5,

    // lead story
    articleSlug: 'black-utopia',

    description:
      'Black Utopia looks at individuality, beauty, knowledge and the possibility of seeing Black identity beyond perfection, performance and imposed standards.',

    openingStatement: [
      'What if Black freedom is not the freedom to become perfect, but the freedom to exist without being required to be?',

      
    ],
  },

  
{
  slug: 'issue-09',

  issueNumber: 9,
  number: 'Issue 09',

  title: 'Okada Man',

  headline:
    'Pelumi Adekoya  and the lives we overlook behind the handlebars.',

  date: 'October 2026',

  status: 'Archive',

  coverImage: okadaMan,

  // lead story
  articleSlug: 'okada-man',

  description:
    'Through Pelumi Adekoya’s Okada Man, Issue 09 explores movement, memory, labor, and the people who carry us through everyday life. A reflection on Nigerian Okada rides, conversations about the state of the nation, and the human lives we often overlook.',


openingStatement: [
  'I remember riding Okadas in Nigeria, feeling the wind against my face and shouting, “Oga, take am easy!” whenever the rider went too fast.',

  'But I rarely thought about the man behind the handlebars. Pelumi Adekoya’s drawing made me remember those journeys, the conversations, and the lives I knew so little about.',

  'Issue 09 is about the people who carry us through everyday life, often without being truly seen.',

  '— Mo Alimi, Editor, Art All Day',
],

},
{
  slug: 'issue-10',

  issueNumber: 10,
  number: 'Issue 10',

  title: 'A Generation That Feels More Than It Can Explain',

  headline:
    'On abstract art, the search for inner peace, and the beauty of not knowing.',

  date: 'October 2026',

  status: 'Archive',

  coverImage: krystalCover,

  // lead story
  articleSlug: 'a-generation-that-feels-more-than-it-can-explain',

  description:
    'Why does art we struggle to understand still leave us curious and intrigued? Issue 10 explores our relationship with abstraction, the search for inner peace, and the power of the unknown. A personal reflection on emotional complexity, spirituality, and the possibility that curiosity itself may be the beginning of connection.',

  openingStatement: [
    'I started writing this piece trying to understand something I have never quite been able to connect with. Abstract art.',

    'Why does something I struggle to understand still leave me so confused and intrigued? Perhaps there is something powerful about the unknown, something that invites us to look inward rather than search for answers in the world around us.',

    'Issue 10 explores abstraction, spirituality, and our generation’s search for meaning, reminding us that we do not have to understand something to be curious about it. And sometimes, curiosity is the beginning of connection.',

    '— Mo Alimi, Editor, Art All Day',
  ],
},


{
  slug: 'issue-11',

  issueNumber: 11,
  number: 'Issue 11',

  title: 'What If I Stayed?',

  headline:
    'On diaspora, belonging, the people we leave behind, and the versions of ourselves we can never return to.',

  date: 'October 2026',

  status: 'Archive',

  coverImage: romeoCover,

  // lead story
  articleSlug: 'what-if-i-stayed',

  description:
    'What happens when the home we remember no longer exists as we knew it? Through the paintings of Rwandan artist Romeo Niyigena, Issue 11 reflects on migration, identity, and the quiet responsibility of preserving our roots. From Nigeria to Hungary and North America, a personal exploration of the lives we leave behind, the friendships that survive distance, and the different versions of ourselves we become along the way.',

  openingStatement: [
    'I left Nigeria when I was barely older than a teenager. Before I knew it, there I was in Debrecen, Hungary, trying to figure life out in a country so different from the one I had always known.',

    'Like many immigrants, I left in search of a better life. But the people I left behind have changed too, and the Nigeria I remember no longer exists in quite the same way. Somewhere between integration and preservation, I began to wonder what happens to the versions of ourselves we leave behind.',

    'Through the evocative paintings of Romeo Niyigena, Issue 11 explores diaspora, belonging, memory, and the complicated meaning of home. Perhaps the question is not whether life would have been better if we stayed, but how we learn to carry the places and people that shaped us.',

    '— Mo Alimi, Editor, Art All Day',
  ],
},


{
  slug: 'issue-12',

  issueNumber: 12,
  number: 'Issue 12',

  title: 'The Beauty of Tea, the Burden of Land',

  headline:
    'On colonial memory, ancestral land, the beauty we inherit, and the histories we are taught not to question.',

  date: 'October 2026',

  status: 'Current Issue',

  coverImage: gallenCover,

  // lead story
  articleSlug: 'the-beauty-of-tea-the-burden-of-land',

  description:
    'Through the documentary Kikuyu Land, Kenyan writer Waithera wa Mwangi examines the uncomfortable histories beneath Kenya’s celebrated tea landscapes. A personal reflection on colonial dispossession, family memory, cultural identity, and the power of cinema to challenge inherited narratives. Issue 12 asks what happens when the things we love carry histories we have never been taught to question.',

  openingStatement: [
    'There is something remarkable about the way art can change what we see. A beautiful landscape may hold a painful history. A familiar tradition may carry questions that generations have avoided. Sometimes, looking more closely means confronting what we would rather leave undisturbed.',

    'In this issue, Kenyan writer Waithera wa Mwangi takes us into the documentary Kikuyu Land, reflecting on the relationship between colonial history, ancestral land, cultural memory, and the stories families pass from one generation to another.',

    'Through her personal encounter with the film, we are reminded that art does more than preserve beauty. It can challenge the narratives we inherit, question who gets to tell our stories, and ask us to reconsider the histories behind the things we love.',

    '— Mo Alimi, Editor, Art All Day',
  ],
},


{
  slug: 'issue-13',

  issueNumber: 13,
  number: 'Issue 13',

  title: 'Mama Said Fix Your Hair',

  headline:
    'On Black hair, professionalism, beauty standards, and the quiet ways we learn what it means to look presentable.',

  date: 'October 2026',

  status: 'Current Issue',

  coverImage: judeCover,

  // lead story
  articleSlug: 'mama-said-fix-your-hair',

  description:
    'Before the world taught us what was professional, home taught us what was presentable. Through the paintings of Lagos-based Nigerian artist Jude Adebayo and his series Hate My Hair, Issue 13 explores the complicated relationship between Black hair, childhood, cultural identity, and social acceptance. From a mother’s preference for a fresh low cut to the rich traditions of Yoruba hairstyling and the expectations of modern workplaces, Mo Alimi questions when natural hair became something we were expected to fix.',

  openingStatement: [
    'Before we question the world’s beauty standards, perhaps we should begin at home. The familiar reminders to cut our hair, look neat, and appear responsible may have shaped our understanding of beauty long before we learned to question them.',

    'In Issue 13, we feature Lagos-based Nigerian artist Jude Adebayo and his painting series Hate My Hair. His exploration of identity, emotion, and self-perception opens a conversation about the complicated relationship between our natural appearance and the expectations placed upon it.',

    'From childhood memories of the barber’s chair to Yoruba hairstyling traditions and the politics of professionalism, this issue asks whether we choose how to present ourselves freely, or whether we sometimes change our appearance to be taken seriously.',

    'Perhaps we were never explicitly taught to hate our hair. Perhaps we simply learned that it looked better when there was less of it.',

    '— Mo Alimi, Editor, Art All Day',
  ],
},


{
  slug: 'issue-14',

  issueNumber: 14,
  number: 'Issue 14',

  title: 'Why Art?',

  headline:
    'On artistic freedom, finding resonance, and the beauty of looking closely.',

  date: 'November 2026',

  status: 'Current Issue',

  coverImage: whyArtCover,

  articleSlug: 'why-art',

  description:
    'Why Art? is a personal reflection by Mo Alimi on the beginnings of Art All Day, the artists who inspire its stories, and the beauty of seeing ourselves through art.',

  openingStatement: [
    'Why art? Perhaps because some things are better felt than explained. Art gives us a way to see ourselves, our memories, and the world through another person’s imagination.',

    'In Issue 14, Mo Alimi reflects on the beginnings of Art All Day, the freedom of artistic expression, and the quiet connections that draw us to the work of artists.',

    '— Mo Alimi, Editor, Art All Day',
  ],
},


// {
//   slug: 'issue-15',

//   issueNumber: 15,
//   number: 'Issue 15',

//   title: 'The Main Character',

//   headline:
//     'On identity, invisibility, societal expectations, and the courage to become the main character in your own life.',

//   date: 'November 2026',

//   status: 'Current Issue',

//   coverImage: melissaCover,

//   articleSlug: 'the-main-character',

//   description:
//     'The Main Character explores Melissa Porter’s I’s, My’s & Me’s, a deeply personal body of work examining identity, societal expectations, invisibility, and self-discovery. Through Targeted, Measured, Liminal Space, and The Alchemist, Mo Alimi reflects on the contradictions of being human and the courage it takes to reclaim ownership of our own stories.',

//   openingStatement: [
//     'We want to be seen, yet sometimes we hide. We want to belong, yet we fear losing ourselves in the process. We spend so much of our lives becoming what others expect of us that we sometimes forget to ask who we wanted to become in the first place.',

//     'In Issue 15, Mo Alimi explores Melissa Porter’s I’s, My’s & Me’s, reflecting on the innocent, the obedient, and the invisible versions of ourselves. Through four compelling works, he considers how societal expectations shape our identities and what happens when we finally begin to question the standards we inherited.',

//     'Perhaps becoming the main character in your own life is not about demanding the spotlight. Perhaps it is about realizing that you were never meant to spend your entire life standing outside it.',

//     '— Mo Alimi, Editor, Art All Day',
//   ],
// },

{
  slug: 'issue-15',

  issueNumber: 15,
  number: 'Issue 15',

  title: 'The Main Character',

  headline:
    'On self-portraiture, vulnerability, and the courage to reclaim how we see ourselves—and how the world sees us.',

  date: 'November 2026',

  status: 'Current Issue',

  coverImage: melissaCover,

  articleSlug: 'the-main-character',

  description:
    'The Main Character explores Melissa Porter’s I’s, My’s & Me’s, a deeply personal collection of photographic self-portraits, collage, and encaustic works confronting identity, body image, vulnerability, and transformation. Through Targeted, Measured, Liminal Space, and The Alchemist, Mo Alimi examines the tension between what an artist chooses to reveal and what a viewer believes they understand. In conversation with Porter, the essay considers how personal histories shape artistic decisions, why visibility does not always mean understanding, and what it means to reclaim authorship of our own image.',

  openingStatement: [
    'We want to be seen, yet sometimes we hide. We want to belong, yet belonging can come at the cost of ourselves. Somewhere between the expectations of others and the freedom to become who we are, we begin negotiating how much of ourselves we are willing to reveal.',

    'In Issue 15, Mo Alimi enters the layered world of Melissa Porter’s I’s, My’s & Me’s. Through four self-portraits—Targeted, Measured, Liminal Space, and The Alchemist—and an intimate conversation with the artist, he explores the personal histories behind her images, the materials that conceal and reveal them, and the fragile relationship between artistic intention and interpretation.',

    'What emerges is not a straightforward story of overcoming hardship or finally stepping into the spotlight. It is a reflection on vulnerability, the contradictions of becoming, and the possibility of telling our own stories without surrendering every part of ourselves to the world.',

    'Perhaps being the main character was never about finally being seen, but about reclaiming the right to decide how we appear, even when the world insists on telling us who we are.',

    '— Mo Alimi, Editor, Art All Day',
  ],
},

{
  slug: 'issue-16',

  issueNumber: 16,
  number: 'Issue 16',

  title: 'The Geometry of Commerce',

  headline:
    'Colour, symbolism and the economics of precision: examining the relationship between artistic intention, craftsmanship, and commercial growth.',

  date: 'December 2026',

  status: 'Current Issue',

  coverImage: robHillCover,

  articleSlug: 'the-geometry-of-commerce',

  description:
    'The Geometry of Commerce explores the artistic practice of Rob Hill, whose distinctive geometric compositions bring together portraiture, abstraction, textiles, and apparel. Drawing inspiration from ancient Egyptian pyramids, Hill transforms the triangle into a visual language characterised by precision, repetition, and an expressive use of colour. Through formal analysis, cultural interpretation, and references to Adele Nozedar’s The Illustrated Signs & Symbols Sourcebook, Mo Alimi examines the distance between artistic intention, audience perception, and commercial value. Set against the evolving creator economy, the essay questions whether a labour-intensive artistic practice can achieve commercial growth without compromising the craftsmanship that makes it distinctive.',

  openingStatement: [
    'A symbol does not necessarily retain its original meaning as it travels through the world. What begins as a historical reference can evolve into an aesthetic language, acquiring new interpretations through colour, material, and human experience. Somewhere along the way, I find myself wondering when colour takes over symbolism.',

    'In Issue 16, Mo Alimi examines the geometric world of Rob Hill, tracing his creative journey from early experimentation with apparel and the visual culture of the 1990s to a disciplined artistic practice inspired by the Egyptian pyramid. Through portraiture, geometric abstraction, and textile compositions, the essay explores the complexities of symbolism, cultural belonging, and the expressive possibilities of colour.',

    'Beyond the pyramid lies another consideration: the economics of precision. The time, masking tape, patience, and human labour required to produce these compositions raise questions about the relationship between craftsmanship and commercial scalability. The design can scale. Can the craftsmanship?',

    'What emerges is not an argument against the commercialisation of art, but an examination of what happens when artistic identity enters the marketplace. A garment can exist simultaneously as art and commodity, just as a symbol can carry personal significance while acquiring an entirely different meaning in the eyes of its audience.',

    'Perhaps the greatest freedom the creator economy can offer an artist is not the ability to produce more, but the ability to decide what deserves to be reproduced, what deserves to remain singular, and what should never be compromised in the pursuit of growth.',

    'Art is commerce. But commerce should not determine the entirety of what art can become.',

    '— Mo Alimi, Editor, Art All Day',
  ],
},

]

export const currentIssue =
  issues.find(
    (issue) =>
      issue.status === 'Current Issue'
  )

export const nextIssue =
  issues.find(
    (issue) =>
      issue.status === 'Coming Next'
  )