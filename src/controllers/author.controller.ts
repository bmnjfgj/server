import { Request, Response } from 'express';
import { readJson, writeJson } from '../utils/db.js';
import { Author, Post, ApiResponse } from '../types/';
import { v4 as uuidv4 } from 'uuid';
import { logger } from '../utils/logger.js';

export async function getAuthors(_req: Request, res: Response): Promise<void> {
    logger.info('Fetching all authors');
    const authors = await readJson<Author>('authors.json');
    res.json({
        success: true,
        data: authors
    } as ApiResponse<Author[]>);
}

export async function createAuthor(req: Request, res: Response): Promise<void> {
    const { name, avatar } = req.body;

    const authors = await readJson<Author>('authors.json');

    const duplicate = authors.find(a => a.name.toLowerCase() === name.toLowerCase());
    if (duplicate) {
        logger.error(`Attempt to create duplicate author: ${name}`);
        res.status(400).json({
            success: false,
            message: 'Author with this name already exists'
        } as ApiResponse<null>);
        return;
    }

    const newAuthor: Author = {
        id: uuidv4(),
        name,
        avatar
    };

    authors.push(newAuthor);
    await writeJson('authors.json', authors);

    logger.success(`Created new author: ${name}`);

    res.status(201).json({
        success: true,
        data: newAuthor,
        message: 'Author created successfully'
    } as ApiResponse<Author>);
}

export async function getAuthorPosts(req: Request, res: Response): Promise<void> {
    const { authorId } = req.params;
    logger.info(`Fetching posts for author ID: ${authorId}`);
    const posts = await readJson<Post>('posts.json');
    const authorPosts = posts.filter(p => p.authorId === authorId);

    res.json({
        success: true,
        data: authorPosts
    } as ApiResponse<Post[]>);
}