import { PostGraphileAmberPreset } from "postgraphile/presets/amber";
import { makePgService } from "postgraphile/adaptors/pg";
import { PgSimplifyInflectionPreset } from "@graphile/simplify-inflection";
import { auth } from "./auth.js";

const preset: GraphileConfig.Preset = {
  extends: [PostGraphileAmberPreset, PgSimplifyInflectionPreset],

  pgServices: [
    makePgService({
      connectionString: process.env.DATABASE_URL,
      schemas: ["app_public"],
    }),
  ],

  grafast: {
    explain: process.env.NODE_ENV !== "production",

    async context(requestContext, args) {
      const req = requestContext.expressv4?.req;
      const pgSettings: Record<string, string> = {
        ...args.contextValue?.pgSettings,
        role: "app_visitor",
      };

      if (req) {
        try {
          const session = await auth.api.getSession({
            headers: req.headers as any,
          });
          if (session?.user?.id) {
            pgSettings["user.id"] = session.user.id;
          }
        } catch {
          // No valid session — pgSettings stays empty, RLS blocks all rows
        }
      }

      return {
        ...args.contextValue,
        pgSettings,
      };
    },
  },

  grafserv: {
    graphqlPath: "/graphql",
    graphiqlPath: "/graphiql",
    graphiql: true,
    websockets: false,
  },
};

export default preset;
