import express from 'express';
import 'dotenv/config';
import cors from 'cors';

const PORT = process.env.PORT || 3000;
console.log(PORT);


const app = express();

// Middlewares.............................................................
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true, limit: '100kb' }));
app.use(express.static('public'));

app.get("/api/v1", (req, res) => {
    res.send("Welcome to the Vastra Backend!");
});


// Routes.....................................................................
import userRoutes from './routes/userRoute.js';
app.use("/api/v1/user", userRoutes);






app.listen(PORT, () => {
    console.log(`Server is listening on PORT ${PORT}, http://localhost:${PORT}`);
});
