export const schema = `
    type Book {
        name: String
        id: Int
        author: Author
    }
    type Query {
        getAllBooks: [Book]
        getBookById(id: Int): Author
    }
`;