export const schema = `
    input NewUser {
        name: String!
        email: String!
        countryCode: String!
        contactNo: String!
        password: String!
    }
    type Mutation {
        createUser(user: NewUser): String
    }
    type Query {
        login(userName: String!, password: String!): String!
    }
`;
