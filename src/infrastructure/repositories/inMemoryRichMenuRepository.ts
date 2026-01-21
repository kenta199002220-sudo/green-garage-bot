import { IRichMenuRepository } from '../../domain/repositories/richMenuRepository';
import { Client } from '@line/bot-sdk';

export class InMemoryRichMenuRepository implements IRichMenuRepository {
    private userRichMenuMap: Map<string, string> = new Map();
    private client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    async getUserIdByRichMenuId(richMenuId: string): Promise<string[]> {
        const users: string[] = [];
        this.userRichMenuMap.forEach((menuId, userId) => {
            if (menuId === richMenuId) {
                users.push(userId);
            }
        });
        return users;
    }

    async getCurrentRichMenuId(userId: string): Promise<string | null> {
        try {
            const richMenuId = await this.client.getRichMenuIdOfUser(userId);
            return richMenuId;
        } catch (e) {
            // 404 if not linked
            return null;
        }
    }

    async linkRichMenu(userId: string, richMenuId: string): Promise<void> {
        await this.client.linkRichMenuToUser(userId, richMenuId);
        this.userRichMenuMap.set(userId, richMenuId);
        console.log(`[Repository] Linked user ${userId} to menu ${richMenuId}`);
    }

    async unlinkRichMenu(userId: string): Promise<void> {
        await this.client.unlinkRichMenuFromUser(userId);
        this.userRichMenuMap.delete(userId);
    }
}
