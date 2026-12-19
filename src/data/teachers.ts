export type Teacher = {
  slug: string;
  name: string;
  degree?: "Bachelor" | "Master";
  branch: "fergana";
  // Photo: /public/lehrer/{slug}.jpg
};

export const teachers: Teacher[] = [
  {
    slug: "herr-jamsher",
    name: "Herr Jamsher Murtazoxonov",
    degree: "Master",
    branch: "fergana",
  },
  {
    slug: "herr-eldor",
    name: "Herr Eldor Khaydaraliev",
    degree: "Bachelor",
    branch: "fergana",
  },
  {
    slug: "frau-saida",
    name: "Frau Saidaxon Mustafoyeva",
    degree: "Bachelor",
    branch: "fergana",
  },
  {
    slug: "frau-gulnoza",
    name: "Frau Gulnozaxon Saloxiddinova",
    degree: "Bachelor",
    branch: "fergana",
  },
  {
    slug: "herr-ulugbek",
    name: "Herr Ulugʻbek Akhmadjonov",
    degree: "Bachelor",
    branch: "fergana",
  },
  {
    slug: "frau-munisa",
    name: "Frau Munisa Abdurazzakova",
    branch: "fergana",
  },
  {
    slug: "frau-sohibaxon",
    name: "Frau Sohibaxon Gʻaniyeva",
    branch: "fergana",
  },
  {
    slug: "herr-islomiddin",
    name: "Herr Islomiddin Jumaboyev",
    branch: "fergana",
  },
  {
    slug: "herr-ibrohimjon",
    name: "Herr Ibrohimjon Azamshoyev",
    branch: "fergana",
  },
  {
    slug: "herr-shamsiddin",
    name: "Herr Shamsiddin Jamoliddinov",
    branch: "fergana",
  },
];
