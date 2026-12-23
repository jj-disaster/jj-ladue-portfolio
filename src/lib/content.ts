// All copy and catalogue data for the site lives here so it can be edited
// without touching layout code. Placeholders are marked TODO.

export interface WorkImage {
  src: string;
  width: number;
  height: number;
  alt: string;
}

export interface Work {
  slug: string;
  title: string;
  year: string;
  /** First entry is the primary plate; extra entries appear below it on the detail page. */
  images: WorkImage[];
}

export const works: Work[] = [
  {
    slug: "guest-book",
    title: "Guest Book",
    year: "2025",
    images: [
      {
        src: "/media/works/guest-book.jpg",
        width: 900,
        height: 1600,
        alt: "A portrait monitor on a dark wall showing a white guest book page: rows of names, timestamps and glitched glyphs.",
      },
    ],
  },
  {
    slug: "mist-migration",
    title: "Mist Migration",
    year: "2026",
    images: [
      {
        src: "/media/works/mist-migration.jpg",
        width: 2240,
        height: 1493,
        alt: "A dark room filled with an arc of swirling, speckled green and white particle light, swirling out from a glowing blue-purple core.",
      },
    ],
  },
  {
    slug: "void",
    title: "Void",
    year: "2025–26",
    images: [
      {
        src: "/media/works/void.jpg",
        width: 900,
        height: 1600,
        alt: "A black field of fine white particles with “lost?” and red “journeying” floating around a pale, glitched rectangle.",
      },
      {
        src: "/media/works/void-alt.jpg",
        width: 900,
        height: 1600,
        alt: "White particle text drifting on black: the words “fade”, “memory”, “forget” and “release” caught in a dense cloud of dots.",
      },
    ],
  },
  {
    slug: "fountain-to-be-rain",
    title: "fountain-to-be/rain",
    year: "2026",
    images: [
      {
        src: "/media/works/fountain-to-be-rain.jpg",
        width: 2240,
        height: 1493,
        alt: "A visitor seated at a kiosk in a bright, frosted gallery, typing while lines of projected text cover the wall in front of her.",
      },
    ],
  },
  {
    slug: "e-equals-s",
    title: "e=g=g=s=c=r=e=e=n=s",
    year: "2026",
    images: [
      {
        src: "/media/works/e-equals-s.jpg",
        width: 2240,
        height: 1493,
        alt: "Three translucent folding screens in a white gallery corner, lit by pale blue projected forms.",
      },
    ],
  },
  {
    slug: "machine-lab-show",
    title: "Machine Lab Show",
    year: "2026",
    images: [
      {
        src: "/media/works/machine-lab-show.jpg",
        width: 2560,
        height: 360,
        alt: "A panoramic field of white particles and small light squares scattering across black.",
      },
    ],
  },
  {
    slug: "j-word",
    title: "J-Word",
    year: "2026",
    images: [
      {
        src: "/media/works/j-word.jpg",
        width: 2240,
        height: 1496,
        alt: "Two performers at laptops on a dark stage, in front of a wall of bright blue glitching projections.",
      },
    ],
  },
];

export function getWork(slug: string): Work | undefined {
  return works.find((w) => w.slug === slug);
}

export function getNextWork(slug: string): Work {
  const i = works.findIndex((w) => w.slug === slug);
  return works[(i + 1) % works.length];
}

export const profile = {
  name: "JJ LaDue",
  alias: "jj_disaster",
  location: "Los Angeles, California",
  /** Short line under the About page lead mark (the "» value" line in the sketch). */
  valueLine: "The elegance of a medium is in the forms hidden inside it.",
  bio: [
    "jj_disaster (JJ LaDue) is a LA based new media artist and creative technologist. Their work, spanning visual art, live visuals, system design, interactive/immersive installation and more, investigates structure, form, and minimalism, focusing on the intuitive connection between the technological interface and the art that it produces, highlighting the elegance of the forms that exist hidden inside of the digital medium. It forcefully transports the viewer into endearing, familiar, alien digital spaces that remain unrecognizable.",
    "Their process focuses on real-time computing, holding the emotional connection to the software as dear as the work that it produces. They represent the visual half of audiovisual group J-word. They’ve showcased work at tiat, Water & Power, Spectra Studio, Cevera Yoon, and many works at CalArts, where they currently study for Creative Computing (grad. 2028).",
  ],
  headshot: {
    src: "/headshot.jpg",
    alt: "JJ LaDue smiling in low light, wearing a thin chain necklace and dark top.",
  },
  /** Typographic stand-ins for logos — swap for real SVG/PNG marks when available. */
  experience: {
    central: { name: "CalArts", note: "Creative Computing, graduating 2028" },
    group: { name: "J-WORD", note: "Visual half of the audiovisual group" },
  },
  // TODO: replace the email and resume with the real ones.
  contact: {
    email: "hello@jjdisaster.com",
    instagramHandle: "@jj_disaster",
    instagramUrl: "https://www.instagram.com/jj_disaster/",
    resumeUrl: "/resume.pdf",
  },
};
