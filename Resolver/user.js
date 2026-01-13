import { v4 as guid } from "uuid";
import { users } from "../temp_users.js";
import { generateToken } from "./../token_service/index.js";

export const resolver = {
  Mutation: {
    createUser: (parent, args, { res }) => {
      //   console.log(args.user, context, parent);
      //   const userId = guid();
      return "User created successfully.";
    },
  },
  Query: {
    login: (parent, args, context) => {
      const { userName, password } = args;
      let user = users.find((u) => u.email === userName);
      if (!user) return "User not found";
      if (user.password !== password) return "Invalid credentials";
      return generateToken({ email: user.email, name: "Rohit", userType: 'Employee' });
    },
  },
};
