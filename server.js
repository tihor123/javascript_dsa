import express from "express";
import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@as-integrations/express5";
import { mergeTypeDefs, mergeResolvers } from "@graphql-tools/merge";
import cors from "cors";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import { GraphQLError } from "graphql";

import { verifyToken } from "./token_service/index.js";
import { schema as booktype } from "./book.schema.js";
import { schema as authortype } from "./author.schema.js";
import { schema as newBook } from "./newbook.schema.js";
import { resolver as bookresolver } from "./book.resolver.js";
import { resolver as authorresolver } from "./author.resolver.js";

import { schema as registerType } from "./Schema/user.js";
import { resolver as registerResolver } from "./Resolver/user.js";

import birds from "./birds.js";

dotenv.config();

const app = express();

const port = process.env.PORT || 3000;

app.use("/birds", birds);

app.get("/", (req, res) => {
  res.send("Hello from Express");
});

// const middleWare = (req, res, next) => {
//   next();
// };

// app.use(middleWare);

const typeDefs = mergeTypeDefs([booktype, authortype, newBook, registerType]);
const resolvers = mergeResolvers([
  bookresolver,
  authorresolver,
  registerResolver,
]);

const server = new ApolloServer({
  typeDefs,
  resolvers,
  includeStacktraceInErrorResponses: false,
});

await server.start();

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(bodyParser.json());

app.use(
  "/graphql",
  expressMiddleware(server, {
    context: async ({ req, res }) => {
      const token = req.headers.authorization;
      const body = req.body;
      if (
        body.operationName === "Login" ||
        body.operationName === "createUser"
      ) {
        return { req, res };
      }
      if (!token)
        throw new GraphQLError("User is not logged in.", {
          extensions: { code: "FORBIDDEN" },
        });
      if (!verifyToken(token))
        throw new GraphQLError("Invalid Token", {
          extensions: { code: "FORBIDDEN" },
        });
      return { req, res };
    },
  })
);

app.listen(port, () => {
  console.log(`🚀🚀🚀 Server is runing at http://localhost:${port}/graphql`);
});
