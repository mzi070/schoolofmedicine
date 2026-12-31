import { modulesForYear } from "./modules";

export type StudyGuide = {
  /** Module code from data/modules.ts. */
  code: string;
  /** Google Drive file ID. */
  driveId: string;
  /** Set when a module has more than one document, or the file is not a plain study guide. */
  label?: string;
};

export const studyGuides: StudyGuide[] = [
  // Year 1 — Semester 1
  { code: "FFFF1113", driveId: "1phtkqAjyNka75AlDbo3iMuboiWbVxv2W", label: "Student and practical guide" },
  { code: "FFFF1213", driveId: "1XUN1fariUZXJsE6sl9nUUKCRe5kj8hWJ" },
  { code: "FFFF1333", driveId: "1w8yn-fqTJw5mXHz1CXVzwPxTdzX6XXcf" },
  { code: "FFFF1412", driveId: "1WMIOv61AWLiXjJeHUMZ9aw-Kgo2_sruL" },
  { code: "FFFF1813", driveId: "19d2m1RmyeQ2wjgYinSPkonkAKdjpkXZH" },
  { code: "DHI113", driveId: "1CuWV3M36SPobC1VeS1ndp5sEXLTXyxui" },
  // Year 1 — Semester 2
  { code: "FFFF1312", driveId: "1GbDStqUMVR-ZcRTqzJjKmoV5i19k9jvF" },
  { code: "FFFF1244", driveId: "1VZQGYxHdbxx5VUuiGol1KUSnXNhH-xPh" },
  { code: "FFFF1223", driveId: "1fcIV1Eqb7489frtn5IYc1YZpvVALWx20" },
  { code: "FFFF1424", driveId: "1blt0pQoH9bEknhumwtpR0ZLNnrSwWNz6" },
  { code: "FFFF1521", driveId: "1Ae0xhpJqSyQRvMorN8X5ep1nk0DDaE5_" },
  { code: "FFFF1622", driveId: "163XjK72x6cr4axp0-9y9vWGc7qX-9d5R" },
  { code: "FFFF1822", driveId: "1liDKBKoNyZWmA1hpE0IM-nwNVG--T9In" },
  // Year 2 — Semester 3
  { code: "FFFF2113", driveId: "1mlf9vwCWkiI4ZBPiuPbVyBztparAW6nH" },
  { code: "FFFF2214", driveId: "1s2d6Ijayzc3t_1WlIvvg3IuWa9XDn5ZP" },
  { code: "FFFF2313", driveId: "1rpe-w5UyOZQ98CwKLlghyHp3hIGvjdvU" },
  { code: "FFFF2433", driveId: "1ktGECgMjqCbzZFiSPe5S6VnrmucOXTic" },
  { code: "FFFF2511", driveId: "1X33Y630ESTLsNp2Rc2c8w89jSnh6dOur" },
  { code: "FFFF2613", driveId: "1n2IZOqHQAg45cnJlj0MG58Sb4UCYRlkX" },
  { code: "FFFF2812", driveId: "17h-K27m4avJlqQp9YZynnMffuxv9fbJB" },
  // Year 2 — Semester 4
  { code: "FFFF2125", driveId: "151bZWfy2CUdyem8PTr1omiuKfQDEj_m3" },
  { code: "FFFF2242", driveId: "1New5NTygGsbMPPnQi5xma1OOc30YI1hr" },
  { code: "FFFF2325", driveId: "1Gx7XLZlga0XCQdlZcHZuu8cHgJxrtZrF" },
  { code: "FFFF2443", driveId: "15LknyxLGaP8XyKEvhc5eEBoXu8uVYLk0" },
  { code: "FFFF2522", driveId: "1pSC1mSyGPu8oT1YHjV1paID46wU6id7B" },
  { code: "FFFF2822", driveId: "1V9tdjrXCTW2bmIOBwJRj7WtDRKfwgIgX" },
  // Year 3
  { code: "FFFF3119", driveId: "1vyUgZSWsLk15FwHFIf4-cFAjJDPCstuz" },
  { code: "FFFF3129", driveId: "1fq9hQFDEp4PSrNMa0Cd_KoeMX9bcAVa0" },
  { code: "FFFF3115", driveId: "1HScboJ7TWIy2EoLlQesyFxAT5dSJKd3O" },
  { code: "FFFF3618", driveId: "1X5ZqFIUYj17emacbFNFghUlNpq3LnF95" },
  { code: "FFFF3512", driveId: "1LSandzzfPB5GjtnLR-rKsAKULYEKrh-4" },
  { code: "FFFF3816", driveId: "1ByN4sJiQz96glp4USjIOIGT3dhciVy1j" },
  { code: "FFFF3816", driveId: "1d55MqOaimmasEtiugN9xTH-8obDO4KX6", label: "Ice-breaking small group discussion" },
  { code: "FFFF3816", driveId: "1bOz50LSCt2I2VHDc7szjsUjheUqtO8L4", label: "Interprofessional learning" },
];

/** A year's guides in module order, grouped under the same headings as the modules. */
export function studyGuideGroupsForYear(year: number) {
  const groups: { title: string; items: (StudyGuide & { name: string; href: string })[] }[] = [];
  for (const m of modulesForYear(year)) {
    for (const g of studyGuides.filter((s) => s.code === m.code)) {
      let group = groups.find((x) => x.title === m.group);
      if (!group) groups.push((group = { title: m.group, items: [] }));
      group.items.push({ ...g, name: m.name, href: `https://drive.google.com/file/d/${g.driveId}/view` });
    }
  }
  return groups;
}
