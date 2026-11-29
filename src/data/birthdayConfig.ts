export type Memory = { id: number; image: string | null; caption: string; note: string };

export const birthdayConfig = {
  name: "Riya",
  giftHeading: "A Little Surprise For You",
  giftPrompt: "Open the gift, cutie!",
  birthdayMessage: "Happy Birthday, gorgeous! Today is all about celebrating you. May your life always be filled with happiness, beautiful memories, endless smiles, and everything your heart wishes for.",
  finalMessage: "Here’s to more laughter, more adventures, and a thousand little moments together. You make the ordinary feel extraordinary. Today, and always, you deserve all the love in the world.",
  musicUrl: null as string | null,
  memories: [
    { id: 1, image: null, caption: "The beginning of something beautiful", note: "Our first little adventure" },
    { id: 2, image: null, caption: "A day I wish I could live twice", note: "Just us, and a little sunshine" },
    { id: 3, image: null, caption: "My favorite place is next to you", note: "The sweetest kind of happiness" },
    { id: 4, image: null, caption: "Little moments, endless laughter", note: "A memory worth keeping forever" },
    { id: 5, image: null, caption: "Here’s to all the memories ahead", note: "The best is yet to come" },
  ] satisfies Memory[],
};