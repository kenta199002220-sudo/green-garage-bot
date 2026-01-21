export interface IRichMenuRepository {
    getUserIdByRichMenuId(richMenuId: string): Promise<string[]>;
    getCurrentRichMenuId(userId: string): Promise<string | null>;
    linkRichMenu(userId: string, richMenuId: string): Promise<void>;
    unlinkRichMenu(userId: string): Promise<void>;
}
