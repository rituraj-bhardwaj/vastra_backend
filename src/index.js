import express from 'express';
import 'dotenv/config';
import cors from 'cors';

const PORT = process.env.PORT || 3000;

const app = express();
app.use(cors());

app.get("/", (req, res) => {
    res.send("Welcome to the Vastra Backend!");
});

app.listen(PORT, () => {
    console.log(`Server is listening on PORT ${PORT}, http://localhost:${PORT}`);
});
