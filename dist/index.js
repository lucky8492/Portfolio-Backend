import express from "express";
import prisma from "./lib/prisma.js";
import cors from "cors";
const app = express();
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true,
}));
app.use(express.json());
app.post("/get-in-touch", async (req, res) => {
    try {
        const { email, name, content } = req.body;
        const customer = await prisma.user.create({
            data: {
                email,
                name,
                content,
            },
        });
        res.status(201).json({
            success: true,
            customer,
        });
    }
    catch (err) {
        res.status(500).json({
            success: false,
            code: err.code,
            message: err.message,
            meta: err.meta,
        });
    }
});
app.listen(3000, () => {
    console.log("🚀 Server running on port 3000");
});
//# sourceMappingURL=index.js.map