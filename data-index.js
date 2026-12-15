// Kinds of entries, how many of each are in the atlas, and the fields each can be grouped by
const EDU_TYPES = {
  public: { n: "Public holidays", count: 341, min: 5, person: 0, f: ["Date", "Country"] },
  national: { n: "National days", count: 38, min: 5, person: 0, f: ["Date", "Country"] },
  religious: { n: "Religious holidays", count: 142, min: 5, person: 0, f: ["Date", "Religion"] },
  holiday: { n: "Holidays and celebrations", count: 401, min: 6, person: 0, f: ["Date", "Religion", "Country"] },
  worldday: { n: "International days", count: 289, min: 6, person: 0, f: ["Date", "Organizer"] },
  festival: { n: "Festivals", count: 223, min: 8, person: 0, f: ["Date", "Located in"] },
  music: { n: "Music festivals", count: 145, min: 10, person: 0, f: ["Genre", "Located in"] }
};
