export const schema = `
    type Author {
        name: String
        id: Int
        email: String
    }
    type Query {
        getAllAuthor: [Author]
        getAuthorById(id: Int): Author
    }
    input AddAuthor {
        name: String!
        email: String!
    }
    type Mutation {
        addAuthor(input: AddAuthor): String
    }
`;
