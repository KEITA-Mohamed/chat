import express, {Request, Response} from 'express';
import morgan from 'morgan';
//import {join} from 'path';
import errorHandler from 'errorhandler';
//import cookieParser from 'cookie-parser';
import {extractUserFromToken, addJwtFeatures} from "./config/jwt.config.js";
import routes from './routes/index.ts';

const app = express();



import './database/index.ts';

app.use(express.json());

app.use(extractUserFromToken);
app.use(addJwtFeatures);

app.use(routes);

// app.post('/api/users', (_, res) => {
//     res.json({ message: 'Route /api/users fonctionne!' });
// });


app.use("/{*any}", (_: Request, res: Response): void => {
    res.status(404).json("mauvaise routes");
});

const port = process.env.PORT || 3000;

app.use(morgan('short'));
app.use(express.urlencoded({extended: true}));
app.use(errorHandler());


app.listen(port, () => {
    console.log(`Server started on port ${port}`);
});
