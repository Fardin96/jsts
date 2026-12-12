// CODE

import { z } from 'zod';

interface data {
  results: {
    name: string;
  }[];
}

type swPeople = z.infer<typeof StarWarsPeopleResults>;

const StarWarsPerson = z.object({
  name: z.string(),
});

const StarWarsPeopleResults = z.object({
  results: z.array(StarWarsPerson),
});

const logStarWarsPeopleResults = (data: data) => {
  //                                    ^ 🕵️‍♂️
  data.results.map((person) => {
    console.log(person.name);
  });
};
