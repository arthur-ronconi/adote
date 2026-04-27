import names from "../utils/pet-names";
import { v4 as uuid } from "uuid";

function randomName(names: string[]) {
  return names[Math.floor(Math.random() * names.length)] as string;
}

type Cat = {
  name: string;
  picture: string;
  id: string;
};

export default defineEventHandler((): Cat[] => {
  let cats = [];
  for (let i = 0; i < 12; i++) {
    cats.push({
      name: randomName(names),
      picture: "https://placecats.com/300/300",
      id: uuid(),
    });
  }
  return cats;
});

// console.log(randomName(names));
