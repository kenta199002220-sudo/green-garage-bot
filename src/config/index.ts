import dotenv from 'dotenv';
dotenv.config();

export const config = {
    channelAccessToken: process.env.CHANNEL_ACCESS_TOKEN || '',
    channelSecret: process.env.CHANNEL_SECRET || '',
    port: process.env.PORT || 3000,
    // Placeholder IDs - これらはsetupRichMenus.tsの実行結果で置き換えることを想定
    richMenuIds: {
        smoothie: process.env.RICH_MENU_ID_SMOOTHIE || '',
        waterproof: process.env.RICH_MENU_ID_WATERPROOF || '',
    }
};
