import { promises as fs } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DB_PATH = path.join(__dirname, '../../db');

export async function readJson<T>(filename: string): Promise<T[]> {
    try {
        const filePath = path.join(DB_PATH, filename);
        const data = await fs.readFile(filePath, 'utf-8');
        return JSON.parse(data);
    } catch (error) {
        return [];
    }
}

export async function writeJson<T>(filename: string, data: T[]): Promise<void> {
    const filePath = path.join(DB_PATH, filename);
    await fs.mkdir(DB_PATH, { recursive: true });
    await fs.writeFile(filePath, JSON.stringify(data, null, 2));
}