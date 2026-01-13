export const schema = `
    interface Look {
        title: String!
        author: Author!
    }

    type Textbook implements Look {
        title: String!
        author: Author!
        courses: [Int!]!
    }

    type ColoringBook implements Look {
        title: String!
        author: Author!
        colors: [String!]!
    }

    type Query {
        books: [Textbook!]!
    }
`