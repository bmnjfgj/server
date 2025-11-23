import express from 'express';
import cors from 'cors';
import { login, logout } from './controllers/user.controller.js';
import { getAuthors, createAuthor, getAuthorPosts } from './controllers/author.controller.js';
import { getPosts, createPost } from './controllers/post.controller.js';
import { logger } from './utils/logger.js';

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.use((req, _res, next) => {
    logger.info(`Incoming ${req.method} request to ${req.url}`);
    next();
});

app.post('/api/login', login);
app.post('/api/logout', logout);

app.get('/api/authors', getAuthors);
app.post('/api/authors', createAuthor);
app.get('/api/authors/:authorId/posts', getAuthorPosts);

app.get('/api/posts', getPosts);
app.post('/api/posts', createPost);

app.listen(PORT, () => {
    logger.info(`Server running on http://localhost:${PORT}`);
});