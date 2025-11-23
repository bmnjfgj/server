import { Request, Response } from 'express';
import { readJson, writeJson } from '../utils/db.js';
import { User, ApiResponse } from '../types/';
import { logger } from '../utils/logger.js';

export async function login(req: Request, res: Response): Promise<void> {
    const { username, password } = req.body;

    if (username !== 'admin' || password !== '123') {
        logger.error(`Failed login attempt for user: ${username}`);
        res.status(401).json({
            success: false,
            message: 'Invalid credentials'
        } as ApiResponse<null>);
        return;
    }

    const users = await readJson<User>('user.json');
    const user: User = { username, isLoggedIn: true };

    if (users.length === 0) {
        await writeJson('user.json', [user]);
    } else {
        users[0] = user;
        await writeJson('user.json', users);
    }

    logger.success(`User ${username} logged in successfully`);

    res.json({
        success: true,
        data: user,
        message: 'Login successful'
    } as ApiResponse<User>);
}

export async function logout(_req: Request, res: Response): Promise<void> {
    const users = await readJson<User>('user.json');

    if (users.length > 0) {
        users[0].isLoggedIn = false;
        await writeJson('user.json', users);
        logger.success('User logged out');
    }

    res.json({
        success: true,
        message: 'Logout successful'
    } as ApiResponse<null>);
}