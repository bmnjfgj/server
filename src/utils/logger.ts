import { promises as fs } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const LOG_FILE = path.join(__dirname, '../../logs.log');

export enum LogMode {
    CONSOLE = "console",
    FILE = "file",
    BOTH = "both",
}

enum COLORS {
    INFO = "\x1b[36m",
    ERROR = "\x1b[31m",
    SUCCESS = "\x1b[32m",
    RESET = "\x1b[0m",
}

export interface Logger {
    info(message: string): void;
    error(message: string): void;
    success(message: string): void;
}

export function getLogMode(): LogMode {
    const logArg = process.argv.find(arg => arg.startsWith('--log-to='));

    if (!logArg) return LogMode.CONSOLE;

    const value = logArg.split('=')[1];

    switch (value) {
        case 'file': return LogMode.FILE;
        case 'both': return LogMode.BOTH;
        case 'console':
        default: return LogMode.CONSOLE;
    }
}

class LoggerService implements Logger {
    private readonly mode: LogMode;

    constructor(mode: LogMode) {
        this.mode = mode;
    }

    private formatDate(): string {
        return new Date().toISOString();
    }

    private formatMessage(type: string, message: string): string {
        return `[${type}]: [${this.formatDate()}] - ${message}`;
    }

    private async writeToFile(message: string): Promise<void> {
        try {
            await fs.appendFile(LOG_FILE, message + '\n', 'utf-8');
        } catch (err) {
            console.error('Failed to write to log file', err);
        }
    }

    private writeToConsole(type: string, message: string, color: COLORS): void {
        const formatted = this.formatMessage(type, message);
        console.log(`${color}${formatted}${COLORS.RESET}`);
    }

    public info(message: string): void {
        const type = 'INFO';
        if (this.mode === LogMode.CONSOLE || this.mode === LogMode.BOTH) {
            this.writeToConsole(type, message, COLORS.INFO);
        }
        if (this.mode === LogMode.FILE || this.mode === LogMode.BOTH) {
            void this.writeToFile(this.formatMessage(type, message));
        }
    }

    public error(message: string): void {
        const type = 'ERROR';
        if (this.mode === LogMode.CONSOLE || this.mode === LogMode.BOTH) {
            this.writeToConsole(type, message, COLORS.ERROR);
        }
        if (this.mode === LogMode.FILE || this.mode === LogMode.BOTH) {
            void this.writeToFile(this.formatMessage(type, message));
        }
    }

    public success(message: string): void {
        const type = 'SUCCESS';
        if (this.mode === LogMode.CONSOLE || this.mode === LogMode.BOTH) {
            this.writeToConsole(type, message, COLORS.SUCCESS);
        }
        if (this.mode === LogMode.FILE || this.mode === LogMode.BOTH) {
            void this.writeToFile(this.formatMessage(type, message));
        }
    }
}

export function createLogger(mode: LogMode): Logger {
    return new LoggerService(mode);
}

export const logger = createLogger(getLogMode());