import express from "express";
import { Client } from "pg";
const app = express();
app.use(express.json());
// postgresql://neondb_owner:npg_BzNvSZW6Xl7M@ep-purple-glade-an0zqtwi-pooler.c-6.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require
const pgClient = new Client({
    user: "neondb_owner",
    password: "npg_BzNvSZW6Xl7M",
    port: 5432,
    host: "ep-purple-glade-an0zqtwi-pooler.c-6.us-east-1.aws.neon.tech",
    database: "neondb",
    ssl: true,
});
pgClient.connect();
app.post("/user-detail", (req, res) => {
    const email = req.body.email;
    const name = req.body.name;
    const article = req.body.article;
});
//# sourceMappingURL=index.js.map