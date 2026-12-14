


import sara10 from '../assets/sara10.jpg'
import luz1 from '../assets/Luz1.jpg'
import noor1 from '../assets/noor1.webp'
import johanna1 from '../assets/johanna1.webp'
import bendt1 from '../assets/Bendt1.jpeg'
import manoela1 from '../assets/manoela1.webp'
import jonas1 from '../assets/jonas1.jpg'
import paula1 from '../assets/paula1.png'
import slawn4 from '../assets/slawn4.jpg'
import wangechi1 from '../assets/wangechi1.jpg'
import sixsiblings from '../assets/sixsiblings.png'
import bekuti1 from '../assets/bekuti1.jpg'
import okereke1 from '../assets/okereke1.jpg'
import supportingCover from '../assets/supporting-cover.png'
import okadaMan from '../assets/okadaMan.png'
import krystalCover from '../assets/krystalCover.png'
import romeoCover from '../assets/romeoCover.png'
import gallen2 from '../assets/gallen2.webp'
import judeCover from '../assets/judeCover.png'
import whyArtCover from '../assets/whyArtCover.png'
import melissaCover from '../assets/melissaCover.png'
import robHillCover from '../assets/robHillCover.png'


type IssueDepartmentFeature = {
  artist: string
  title: string
  description: string[]
  image: string
  imageAlt: string
  caption: string
  link: string
}

type IssueDepartmentGroup = {
  issueNumber: number
  departments: Record<string, IssueDepartmentFeature>
}

type IssueDepartments = Record<string, IssueDepartmentGroup>

export const issueDepartments: IssueDepartments = {
  'issue-01': {
    issueNumber: 1,

    departments: {
      'artist-pick': {
        artist: 'Luz Carabano',
        title: 'The Intimacy of Painting',

        description: [
          'Luz Carabano approaches painting intuitively rather than descriptively, allowing intimacy and feeling to guide the work.',

          'Her practice asks what happens when painting becomes less about describing the world and more about experiencing it through color, gesture, presence, and emotion.',
        ],

        image: luz1,
        imageAlt: 'Artwork by Luz Carabano',
        caption: 'Suelo',

        link: '/artists/luz-carabano',
      },

      'faith-and-form': {
        artist: 'Sara Anstis',
        title: 'Soft Pastel, Folklore & Dreams',

        description: [
          'Sara Anstis creates strange psychological landscapes where soft pastel, folklore, dreams, nature, and biomorphic figures meet.',

          'Her work moves between the familiar and the uncanny, creating spaces where bodies, animals, landscapes, and imagination seem to exist at the same time.',
        ],

        image: sara10,
        imageAlt: 'Artwork by Sara Anstis',
        caption: 'Soft Pastel, Folklore & Dreams',

        link: '/artists/sara-anstis',
      },

      'the-inner-image': {
        artist: 'Nour Bishouty',
        title: 'Displacement of Possession',

        description: [
          'Nour Bishouty explores displacement and possession through a practice concerned with identity, belonging, memory, and the things we carry with us.',

          'Her work considers how objects, images, histories, and personal narratives can shift meaning when they move between places and contexts.',
        ],

        image: noor1,
        imageAlt: 'Artwork by Nour Bishouty',
        caption: 'Displacement of Possession',

        link: '/artists/nour-bishouty',
      },

      'studio-notes': {
        artist: 'Johanna Dumet',
        title: 'The Search for Meaning and Beauty',

        description: [
          'Johanna Dumet’s work reflects a search for meaning and beauty in everyday life.',

          'Her practice creates space for observation, feeling, and the small details through which ordinary experiences begin to carry greater significance.',
        ],

        image: johanna1,
        imageAlt: 'Artwork by Johanna Dumet',
        caption: 'Repas de société: Dames et Mandu',

        link: '/artists/johanna-dumet',
      },

      'slow-looking': {
        artist: 'Bendt Eyckermans',
        title: 'A Generation of Preservation',

        description: [
          'Bendt Eyckermans looks at a generation shaped by preservation, memory, and the tension between what is inherited and what is changing.',

          'His paintings invite a slower form of attention, allowing details, environments, and fragments of everyday life to reveal themselves gradually.',
        ],

        image: bendt1,
        imageAlt: 'Artwork by Bendt Eyckermans',
        caption: 'A Generation of Preservation',

        link: '/artists/bendt-eyckermans',
      },

      'surface-study': {
        artist: 'Manoela Medeiros',
        title: 'Space as a Living Body',

        description: [
          'Manoela Medeiros creates work shaped by material structures, treating space almost like a living body.',

          'Her practice considers how materials, architecture, surfaces, and physical environments can carry memory, movement, and presence.',
        ],

        image: manoela1,
        imageAlt: 'Artwork by Manoela Medeiros',
        caption: 'Space as a Living Body',

        link: '/artists/manoela-medeiros',
      },

      'street-to-studio': {
        artist: 'Jonas Höschl',
        title: 'A German-Born Perspective',

        description: [
          'Jonas Höschl is a German-born artist whose practice moves through contemporary culture, images, history, and the conditions surrounding everyday life.',

          'His work considers how visual language can carry social and cultural meaning while remaining connected to the world outside the studio.',
        ],

        image: jonas1,
        imageAlt: 'Artwork by Jonas Höschl',
        caption: 'A German-Born Perspective',

        link: '/artists/jonas-hoeschl',
      },

      'exhibition-notes': {
        artist: 'Paula Siebra',
        title: 'Softened Contours',

        description: [
          'Paula Siebra works through softened contours, allowing form and atmosphere to remain open rather than fixed.',

          'Her work invites attention toward subtle changes in shape, edge, color, and visual atmosphere.',
        ],

        image: paula1,
        imageAlt: 'Artwork by Paula Siebra',
        caption: 'Softened Contours',

        link: '/artists/paula-s',
      },
    },
  },
// Issue 2 Departments
'issue-02': {
  issueNumber: 2,

  departments: {

        'street-to-studio': {
      artist: 'Slawn',
      title: 'Living Dangerously',

      description: [
        'The first time I really tried to understand Slawn’s art, I wasn’t sure I did. Maybe I was looking too hard at the paintings.',

        'Slawn’s practice moves beyond the canvas into skate culture, fashion, spectacle, business, performance, and the mythology surrounding the artist himself.',
      ],

      image: slawn4,
      imageAlt: 'Artwork by Slawn',
      caption: 'Slawn',

      link: '/articles/living-dangerously',
},
  //   'street-to-studio': {
  //     artist: 'Slawn',
  //     title: 'The Joke Is Serious',

  //     description: [
  //       'Slawn moves through contemporary art with the energy of someone who understands that painting, performance, fashion, business, celebrity, and internet culture can all become part of the same artistic language.',

  //       'The work raises a larger question for contemporary art: what happens when the spectacle surrounding the artist becomes almost impossible to separate from the paintings themselves?',
  //     ],

  //     image: slawn4,
  //     imageAlt: 'Artwork by Slawn',
  //     caption: 'Selected work by Slawn',

  //     link: '/artists/slawn',
  //   },


    'studio-notes': {
      artist: 'Woolly Mo',
      title: 'Six Siblings',

      description: [
        'Six Siblings is an unreleased recording presented through Art All Day as a study of family, memory, survival, inheritance, and the different ways siblings carry the same history.',

        'Moving between music, poetry, and visual storytelling, the piece treats six siblings like six painters — each working from the same family history but leaving a different mark.',
      ],

      image: sixsiblings,
      imageAlt: 'Six siblings artwork for Six Siblings by Woolly Mo',
      caption: 'Six Siblings — unreleased recording by Woolly Mo',

      link: '/studio-hours/six-siblings',
    },


      'the-inner-image': {
        artist: 'Wangechi Mutu',
        title: 'The Body Is Not Neutral',

        description: [
          'For centuries, the African body has been looked at, classified, collected, photographed, exoticized, and explained by someone else. Wangechi Mutu reverses the direction of that gaze.',

          'Her figures do not arrive asking to be understood. They mutate. They seduce. They threaten. Human anatomy collides with plants, machines, animals, ornament, mythology, and fragments of visual culture until the body stops behaving like a stable category.',

          'That instability is part of the power.',

          'Mutu does not simply place African identity inside contemporary art. Her work questions the visual systems that decided what Africa, femininity, beauty, civilization, and even humanity were supposed to look like in the first place.',
        ],

        image: wangechi1,
        imageAlt: 'Artwork by Wangechi Mutu',
        caption: 'Wangechi Mutu',

        link: '/artists/wangechi-mutu',
      },
  },
},

      // Issue 3 Departments
'issue-03': {
  issueNumber: 3,

  departments: {
    'quiet reflection': {
      artist: 'Jules Bekuti',
      title: 'When Peace Has a History',

      description: [
        'There is a serenity in Jules Bekuti’s paintings that feels almost therapeutic — soft, restrained, and deeply attentive to presence.',

        'The longer you look, the more that calm begins to carry questions of migration, Black identity, memory, belonging, and what it means for peace to have a history.',
      ],

      image: bekuti1,
      imageAlt: 'Artwork by Jules Bekuti',
      caption: 'Jules Bekuti',

      link: '/studio-hours/when-peace-has-a-history',
    },


    },
  },


  // Issue 4 Departments
'issue-04': {
  issueNumber: 4,

  departments: {
    'memory and identity': {
      artist: 'Okereke',
      title: 'The Good Old Days',

      description: [
        'Cabin biscuits, Coke bottles, NYSC uniforms, and photographs that took weeks to return — Okereke paints a Nigeria that survives in memory.',

        'Through cultural identity, human connection, and the ordinary objects of everyday life, his paintings document an African millennial experience caught between a pre-digital past and an increasingly digital present.',
      ],

      image: okereke1,
      imageAlt: 'Artwork by Okereke',
      caption: 'Okereke',

      link: '/studio-hours/the-good-old-days',
    },
  },
},


'issue-08': {
  issueNumber: 8,

  departments: {
    'studio-notes': {
      artist: 'Mo Alimi',

      title: 'Who Taught You What Success Looks Like?',

      description: [
        'A painting of a young Black girl beside a stack of books raised a question: why do we so quickly associate knowledge with books, classrooms and formal education?',

        'This supporting story considers mothers, oral tradition, lived experience and the forms of intelligence that exist beyond Western institutions.',
      ],

      image: supportingCover,

      imageAlt:
        'Artwork by Joshua Oyeleye featuring a young girl and books',

      caption:
        'Artwork by Joshua Oyeleye',

      link:
        // '/studio-hours/who-taught-you-what-knowledge-looks-like',
        '/studio-hours/black-utopia'
    },
  },
},


'issue-09': {
  issueNumber: 9,

  departments: {
    'studio-notes': {
      artist: 'Mo Alimi',

      title: 'Before the Handlebars',

      description: [
        'Some Okada riders speak of classrooms, examinations and the futures they once imagined. Their stories raise a question: how much of a person can we understand from the work they do?',

        'A reflection on education, ambition, dignity and the distance between the lives people imagined and the lives they now navigate.',
      ],

      image: okadaMan,

      imageAlt:
        'Okada Man drawing by Adekoya Pelumi featuring motorcycle riders',

      caption:
        'Okada Man — Artwork by Adekoya Pelumi',

      link:
        '/studio-hours/okada-man',
    },
  },
},


'issue-10': {
  issueNumber: 10,

  departments: {
    'studio-notes': {
      artist: 'Mo Alimi',

      title: 'The Spirituality of the Unknown',

      description: [
        'Why does abstract art continue to intrigue us even when we struggle to understand it? Perhaps our fascination with the unknown reflects something deeper: a search for inner peace, identity, and the parts of ourselves we have yet to discover.',

        'A reflection on abstraction, emotional uncertainty, spiritual connection, and the possibility that curiosity itself may be the beginning of connection.',
      ],

      image: krystalCover,

      imageAlt:
        'Abstract painting with layered geometric forms in burgundy, brown, cream, and earthy tones',

      caption:
        'Abstract artwork — Artist and title to be credited',

      link:
        '/studio-hours/a-generation-that-feels-more-than-it-can-explain',
    },
  },
},


'issue-11': {
  issueNumber: 11,

  departments: {
    'studio-notes': {
      artist: 'Mo Alimi',

      title: 'What If I Stayed?',

      description: [
        'What happens when the home we remember no longer exists as we knew it? Through the paintings of Rwandan artist Romeo Niyigena, we reflect on diaspora, belonging, and the versions of ourselves we leave behind in search of a better life.',

        'A personal journey from Nigeria to Hungary and North America, exploring integration, cultural preservation, friendships that survive distance, and the quiet realization that neither we nor the people we left behind remain unchanged.',
      ],

      image: romeoCover,

      imageAlt:
        'Painting by Romeo Niyigena depicting a smiling woman in a blue cap, orange jacket, and blue trousers, seated in an armchair surrounded by colorful flowers',

      caption:
        'Artwork by Romeo Niyigena — Featured in Art All Day Issue 11',

      link:
        '/studio-hours/what-if-i-stayed',
    },
  },
},

'issue-12': {
  issueNumber: 12,

  departments: {
    'culture-criticism': {
      artist: 'Guest Contributor',

      title: 'The Beauty of Tea, the Burden of Land',

      description: [
        'What happens when the beauty of a landscape conceals a painful history? Through the documentary Kikuyu Land, a Kenyan writer reflects on colonial dispossession, ancestral memory, and the stories we inherit about the places we call home.',

        'A personal exploration of cinema, identity, language, and decolonisation, questioning who gets to tell our stories and what it means to confront the histories behind the things we love.',
      ],

      image: gallen2,

      imageAlt:
        'Cover artwork for The Beauty of Tea, the Burden of Land, an essay examining the documentary Kikuyu Land',

      caption:
        'The Beauty of Tea, the Burden of Land — Art All Day',

      link:
        '/studio-hours/the-beauty-of-tea-the-burden-of-land',
    },
  },
},



'issue-13': {
  issueNumber: 13,

  departments: {
    'culture-criticism': {
      artist: 'Mo Alimi',

      title: 'Mama Said Fix Your Hair',

      description: [
        'Before the world taught us what was professional, home taught us what was presentable. Through childhood memories of fresh low cuts, a mother’s expectations, and the paintings of Lagos-based Nigerian artist Jude Adebayo, we examine how Black hair became a measure of neatness, responsibility, and social acceptance.',

        'Featuring Jude Adebayo’s Hate My Hair series, a personal reflection on Yoruba hairstyling traditions, beauty standards, and the politics of professionalism. An exploration of how we learn to see our natural hair through the expectations of others, and whether we were ever taught to hate it.',
      ],

      image: judeCover,

      imageAlt:
        'Painting by Jude Adebayo from his Hate My Hair series, featuring a contemplative woman with expansive textured Black hair',

      caption:
        'Mama Said Fix Your Hair — Featuring Jude Adebayo, Art All Day Issue 13',

      link:
        '/studio-hours/mama-said-fix-your-hair',
    },
  },
},


'issue-14': {
  issueNumber: 14,

  departments: {
    'culture-criticism': {
      artist: 'Mo Alimi',

      title: 'Why Art?',

      description: [
        'Why art? In this personal editor’s note, Mo Alimi reflects on the beginnings of Art All Day, his love for visual expression, and the desire to create a space that brings artists and their stories together. What began as curiosity has grown into an exploration of artistic freedom, culture, and the beauty of paying attention.',

        'From a conversation with Adrielle and discovering Art on My Mind by bell hooks to finding resonance in the works of artists like Ben Cowan and Pelumi, Why Art? explores the invisible connections between art, memory, and identity. A reflection on why we create, why we look, and how we sometimes discover ourselves through the eyes of an artist.',
      ],

      image: whyArtCover,

      imageAlt:
        'Portrait of Mo Alimi outdoors, wearing sunglasses, featured on the Why Art? editor’s note cover for Art All Day Issue 14',

      caption:
        'Why Art? — An Editor’s Note by Mo Alimi, Art All Day Issue 14',

      link:
        '/studio-hours/why-art',
    },
  },
},



'issue-15': {
  issueNumber: 15,

  departments: {
    'art-and-reflection': {
      artist: 'Mo Alimi',

      title: 'The Main Character',

      description: [
        'What does it mean to become the main character in your own life? Through Melissa Porter’s I’s, My’s & Me’s, Mo Alimi explores the contradictions of identity, invisibility, societal expectations, and the courage to reclaim ownership of our own stories. A reflection on the different versions of ourselves we carry through life and the expectations that shape who we become.',

        'From the innocence of Targeted and the societal pressures of Measured to the quiet transformation of Liminal Space and the self-discovery of The Alchemist, this essay examines how we learn to see ourselves beyond the standards imposed upon us. An exploration of womanhood, beauty, intelligence, and the freedom to take up space without apology.',
      ],

      image: melissaCover,

      imageAlt:
        'Editorial collage featuring artworks from Melissa Porter’s I’s, My’s & Me’s collection, with layered portraits, abstract textures, and a blurred female silhouette for Art All Day Issue 15',

      caption:
        'The Main Character — Exploring Melissa Porter’s I’s, My’s & Me’s. An essay by Mo Alimi, Art All Day Issue 15',

      link:
        '/departments/art-and-reflection',
    },
  },
},

'issue-16': {
  issueNumber: 16,

  departments: {
    'Art Is Commerce': {
      artist: 'Mo Alimi',

      title: 'The Geometry of Commerce',

      description: [
        'When does colour take over symbolism, and how does an artist scale a creative practice built on precision? Through the work of Rob Hill, Mo Alimi examines the intersection of geometric abstraction, cultural identity, craftsmanship, and commerce. An exploration of how a simple geometric form, inspired by the Egyptian pyramid, evolves into a distinctive visual language across portraiture, abstraction, textiles, and apparel.',

        'From the multiplicity of meaning behind the triangle to the expressive power of colour and the human labour concealed within geometric precision, this essay questions the relationship between artistic intention, audience perception, and commercial value. Within the evolving creator economy, can an artist achieve economic growth without compromising the craftsmanship and individuality that make the work valuable?',
      ],

      image: robHillCover,

      imageAlt:
        'Art All Day Issue 16 editorial cover featuring Rob Hill’s geometric portrait against a vibrant yellow background, with angular facial structures, intricate textile patterns, and multicoloured apparel',

      caption:
        'The Geometry of Commerce — Rob Hill. Colour, symbolism and the economics of precision. An essay by Mo Alimi, Art All Day Issue 16',

      link:
        '/departments/the-geometry-of-commerce',
    },
  },
},
}