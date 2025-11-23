import { Request, Response } from 'express';
import { readJson, writeJson } from '../utils/db.js';
import { Post, ApiResponse } from '../types/';
import { v4 as uuidv4 } from 'uuid';
import { logger } from '../utils/logger.js';

export async function getPosts(_req: Request, res: Response): Promise<void> {
    logger.info('Fetching all posts');
    const posts = await readJson<Post>('posts.json');
    const sortedPosts = posts.sort((a, b) => b.createdAt - a.createdAt);

    res.json({
        success: true,
        data: sortedPosts
    } as ApiResponse<Post[]>);
}

export async function createPost(req: Request, res: Response): Promise<void> {
    const { authorId, title, body, type } = req.body;

    const newPost: Post = {
        id: uuidv4(),
        authorId,
        title,
        body,
        type,
        createdAt: Date.now()
    };

    const posts = await readJson<Post>('posts.json');
    posts.push(newPost);
    await writeJson('posts.json', posts);

    logger.success(`New post created: "${title}"`);

    res.status(201).json({
        success: true,
        data: newPost,
        message: 'Post created successfully'
    } as ApiResponse<Post>);
}