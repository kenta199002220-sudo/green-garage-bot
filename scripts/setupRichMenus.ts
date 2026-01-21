import { Client, RichMenu } from '@line/bot-sdk';
import { config } from '../src/config'; // Assumes config can run via ts-node
import * as fs from 'fs';
import * as path from 'path';

// Note: Config might need adjustments if run from root.
// For this script, we'll instantiate client directly with Env vars or hardcoded for a moment if config fails.
// Better: rely on dotenv loading in config.

const client = new Client({
    channelAccessToken: config.channelAccessToken || process.env.CHANNEL_ACCESS_TOKEN || '',
    channelSecret: config.channelSecret || process.env.CHANNEL_SECRET || '',
});

const richMenuSmoothie: RichMenu = {
    size: { width: 2500, height: 1686 },
    selected: false,
    name: 'SmoothieMenu',
    chatBarText: 'スムージーメニュー',
    areas: [
        {
            bounds: { x: 0, y: 0, width: 1250, height: 843 },
            action: { type: 'message', text: 'メニューを見る' }
        },
        {
            bounds: { x: 1250, y: 0, width: 1250, height: 843 },
            action: { type: 'message', text: 'クーポン' }
        },
        {
            bounds: { x: 0, y: 843, width: 1250, height: 843 },
            action: { type: 'message', text: 'スタンプカード' }
        },
        {
            bounds: { x: 1250, y: 843, width: 1250, height: 843 },
            action: { type: 'message', text: 'お家の相談・修理へ' }
        }
    ]
};

const richMenuWaterproof: RichMenu = {
    size: { width: 2500, height: 1686 },
    selected: false,
    name: 'WaterproofMenu',
    chatBarText: '防水工事メニュー',
    areas: [
        {
            bounds: { x: 0, y: 0, width: 1250, height: 843 },
            action: { type: 'uri', label: 'LINEで相談', uri: 'https://line.me/' } // Placeholder URI
        },
        {
            bounds: { x: 1250, y: 0, width: 1250, height: 843 },
            action: { type: 'uri', label: '工事の事例', uri: 'https://google.com' } // Placeholder
        },
        {
            bounds: { x: 0, y: 843, width: 1250, height: 843 },
            action: { type: 'message', text: '会社のこと' }
        },
        {
            bounds: { x: 1250, y: 843, width: 1250, height: 843 },
            action: { type: 'message', text: 'スムージーへ戻る' }
        }
    ]
};

async function setup() {
    try {
        console.log('Creating Smoothie Menu...');
        const smoothieId = await client.createRichMenu(richMenuSmoothie);
        console.log(`Smoothie Menu ID: ${smoothieId}`);

        // Upload Image (Placeholder check)
        const smoothieImgPath = path.join(__dirname, '../assets/smoothie_menu.png');
        if (fs.existsSync(smoothieImgPath)) {
            await client.setRichMenuImage(smoothieId, fs.createReadStream(smoothieImgPath));
            console.log('Uploaded Smoothie Menu Image.');
        } else {
            console.warn(`Warning: Image not found at ${smoothieImgPath}. Skipping upload.`);
        }

        console.log('Creating Waterproof Menu...');
        const waterproofId = await client.createRichMenu(richMenuWaterproof);
        console.log(`Waterproof Menu ID: ${waterproofId}`);

        // Upload Image
        const waterproofImgPath = path.join(__dirname, '../assets/waterproof_menu.png');
        if (fs.existsSync(waterproofImgPath)) {
            await client.setRichMenuImage(waterproofId, fs.createReadStream(waterproofImgPath));
            console.log('Uploaded Waterproof Menu Image.');
        } else {
            console.warn(`Warning: Image not found at ${waterproofImgPath}. Skipping upload.`);
        }

        console.log('\n--- SETUP COMPLETE ---');
        console.log('Add these IDs to your .env file:');
        console.log(`RICH_MENU_ID_SMOOTHIE=${smoothieId}`);
        console.log(`RICH_MENU_ID_WATERPROOF=${waterproofId}`);

    } catch (error: any) {
        console.error('Failed to setup rich menus:', error.originalError?.response?.data || error);
    }
}

setup();
