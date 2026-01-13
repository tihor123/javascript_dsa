import { author } from "./author.resolver.js";

export const books = [
  {
    id: 1,
    name: "Life is a jourey",
    authorId: 1,
  },
  {
    id: 2,
    name: "How to become a millionare",
    authorId: 2,
  },
  {
    id: 3,
    name: "A girl in the darkness",
    authorId: 4,
  },
  {
    id: 4,
    name: "Happy Ending",
    authorId: 4,
  },
];

export const resolver = {
  Query: {
    getAllBooks: () => {
      return books;
    },
    getBookById: (_, { id }) => {
      return books.find((item) => item.id == id);
    },
  },
  Book: {
    author: (parent, args, context) => {
      const { authorId } = parent;
      return author.find((item) => item.id == authorId);
    },
  },
};
