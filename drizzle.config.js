/** @type { import("drizzle-kit").Config } */
export default {
    schema: "./utils/schema.jsx",
    dialect: 'postgresql',
    dbCredentials: {
      url: 'postgresql://neondb_owner:8rzyBsb9JOwZ@ep-super-dream-a5j0ma1o.us-east-2.aws.neon.tech/neondb?sslmode=require'
    }
  }