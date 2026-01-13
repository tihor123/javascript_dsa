export const author = [
  {
    id: 1,
    name: "Rohit",
    email: "r@gmail.com",
  },
  {
    id: 2,
    name: "Ajit",
    email: "a@gmail.com",
  },
  {
    id: 3,
    name: "Hema",
    email: "h@gmail.com",
  },
  {
    id: 4,
    name: "Neha",
    email: "n@gmail.com",
  },
];

export const resolver = {
  Query: {
    getAllAuthor: (parent, args, context) => {
      // console.log(context)
      return author;
    },
    getAuthorById: (parent, { id }, context) => {
      return author.find((item) => item.id == id);
    },
  },
  Mutation: {
    addAuthor: (parent, args, context) => {
      console.log(context);
      const { name, email } = args.input;
      const newAuthor = {
        id: author.length + 1,
        name,
        email,
      };
      author.push(newAuthor);
      return "Author created with id " + newAuthor.id;
    },
  },
};
