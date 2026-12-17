import express from "express";
import cors from "cors";
import routes from "./router";

const app = express()

app.use(express.json())
app.use(cors())
app.use(routes)

const PORT = Number(process.env.PORT) || 3000

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});

export default app