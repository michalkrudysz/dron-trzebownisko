import type { Localized } from "./language";

type ReferencesCopy = {
  title: string;
  story: string[];
  more: string;
  less: string;
  instructions: string;
};

const REFERENCES_CONTENT = {
  PL: {
    title: "Co piszą o mnie",
    story: [
      "Można zauważyć, że wszystkie zebrane referencje pochodzą z roku 2023, co wynika z prostego faktu: nigdy wcześniej nie zbierałem referencji po zakończonych projektach. Zmiana nastąpiła, gdy w mojej głowie zrodził się pomysł odświeżenia tej witryny. Wówczas zwróciłem się z prośbą o referencje do firm, z którymi współpracowałem i z którymi wciąż pozostałem w kontakcie.",
      "W świecie, gdzie każdy kadr, ścieżka dźwiękowa czy dobrany kolor niesie za sobą znaczenie i opowiada historię, nic tak nie świadczy o zaangażowaniu, jak opinie osób, dla których miałem przyjemność tworzyć. Zdobyte referencje stanowią dla mnie przede wszystkim świadectwo pasji i zaangażowania, które wkładałem w każdy projekt.",
    ],
    more: "Czytaj dalej",
    less: "Zwiń",
    instructions: "Wybierz referencję, aby zobaczyć skan dokumentu.",
  },
  EN: {
    title: "What they write about me",
    story: [
      "It can be noticed that all collected references come from the year 2023, which results from a simple fact: I never collected references after completed projects before. The change occurred when the idea of refreshing this website was born in my mind. Then, I reached out for references to the companies I had worked with and with which I still remained in contact.",
      "In a world where every frame, soundtrack, or chosen color carries meaning and tells a story, nothing speaks to commitment quite like the opinions of those for whom I had the pleasure of creating. The references I have obtained are, above all, a testament to the passion and commitment I put into every project.",
    ],
    more: "Read more",
    less: "Show less",
    instructions: "Select a reference to view the scanned document.",
  },
} satisfies Localized<ReferencesCopy>;

export default REFERENCES_CONTENT;
