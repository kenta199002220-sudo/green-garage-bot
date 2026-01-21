import { Client, WebhookEvent, MessageAPIResponseBase } from '@line/bot-sdk';
import { config } from '../../config';
import { IRichMenuRepository } from '../../domain/repositories/richMenuRepository';
import { MessageBuilder } from './messageBuilder';

export class LineService {
    private client: Client;
    private richMenuRepo: IRichMenuRepository;

    constructor(client: Client, richMenuRepo: IRichMenuRepository) {
        this.client = client;
        this.richMenuRepo = richMenuRepo;
    }

    async handleEvent(event: WebhookEvent): Promise<MessageAPIResponseBase | undefined> {
        if (event.type !== 'message' || event.message.type !== 'text') {
            return;
        }

        const userId = event.source.userId;
        if (!userId) return;

        const text = event.message.text;

        // --- Rich Menu A (Smoothie) Logic ---
        if (text === 'メニューを見る') {
            return this.client.replyMessage(event.replyToken, MessageBuilder.getSmoothieMenu());
        }
        if (text === 'クーポン') {
            return this.client.replyMessage(event.replyToken, MessageBuilder.getCoupon());
        }
        if (text === 'スタンプカード') {
            return this.client.replyMessage(event.replyToken, MessageBuilder.getStampCardRaw());
        }
        if (text === 'お家の相談・修理へ') {
            // Switch to Waterproof Mode
            if (config.richMenuIds.waterproof) {
                await this.richMenuRepo.linkRichMenu(userId, config.richMenuIds.waterproof);
                return this.client.replyMessage(event.replyToken, MessageBuilder.getSwitchToWaterproof());
            } else {
                return this.client.replyMessage(event.replyToken, { type: 'text', text: 'エラー：防水モードへの入り口が見つかりません。（ID未設定）' });
            }
        }

        // --- Rich Menu B (Waterproof) Logic ---
        // "LINEで相談" -> This is a URI action in Rich Menu, usually opens a keyboard or URL.
        // However, if they type, we can handle specific keywords.

        if (text === '会社のこと') {
            return this.client.replyMessage(event.replyToken, MessageBuilder.getCompanyInfo());
        }
        if (text === 'スムージーへ戻る') {
            // Switch to Smoothie Mode
            if (config.richMenuIds.smoothie) {
                await this.richMenuRepo.linkRichMenu(userId, config.richMenuIds.smoothie);
                return this.client.replyMessage(event.replyToken, MessageBuilder.getSwitchToSmoothie());
            }
        }

        // Default Fallback
        return this.client.replyMessage(event.replyToken, MessageBuilder.getDefaultResponse());
    }
}
