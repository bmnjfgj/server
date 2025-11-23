export enum PostType {
    Games = 'Games',
    Sports = 'Sports',
    Study = 'Study',
    Life = 'Life',
    Music = 'Music'
}

export const POST_COLORS: Record<PostType, string> = {
    [PostType.Games]: 'badge-primary',
    [PostType.Sports]: 'badge-secondary',
    [PostType.Study]: 'badge-accent',
    [PostType.Life]: 'badge-info',
    [PostType.Music]: 'badge-success'
};

export const AVATARS: string[] = [
    '/avatars/caitlyn.png',
    '/avatars/ekko.png',
    '/avatars/heimerdinger.png',
    '/avatars/jinx.png',
    '/avatars/mel.png',
    '/avatars/poro.png',
    '/avatars/vi.png'
];

export interface Author {
    id: string;
    name: string;
    avatar: string;
}

export interface Post {
    id: string;
    authorId: string;
    title: string;
    body: string;
    type: PostType;
    createdAt: number;
}

export interface User {
    username: string;
    password?: string;
    isLoggedIn: boolean;
}

export interface ApiResponse<T> {
    success: boolean;
    data?: T;
    message?: string;
}