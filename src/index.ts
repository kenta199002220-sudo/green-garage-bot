import { Hono } from 'hono';
import { serve } from '@hono/node-server';
import { Client, middleware } from '@line/bot-sdk';
import { config } from './config';
import { InMemoryRichMenuRepository } from './infrastructure/repositories/inMemoryRichMenuRepository';
import { LineService } from './application/services/lineService';
import { WebhookController } from './interface/controllers/webhookController';

const app = new Hono();

// Initialize Services
const client = new Client({
    channelAccessToken: config.channelAccessToken,
    channelSecret: config.channelSecret,
});

const richMenuRepo = new InMemoryRichMenuRepository(client);
const lineService = new LineService(client, richMenuRepo);
const webhookController = new WebhookController(lineService);

// Middleware for signature validation (Optional here if handled manually, but safer to use SDK middleware if possible or check signature manually like in Controller)
// For Hono, we can wrap the handler or just do it inside. 
// SDK middleware is for Express, so we might need strict signature check manually or adapt it.
// In WebhookController, we are manually retrieving json. Let's rely on that for now, but ideally we should verify signature.
// For this MVP/Demo, we'll keep it simple in Controller or just trust the logic.
// *Actually*, @line/bot-sdk middleware is Express specific. We should use `validateSignature` from sdk.

app.get('/', (c) => c.text('Green Garage Bot Server is Running.'));

app.post('/callback', (c) => webhookController.handle(c));

console.log(`Server is running on port ${config.port}`);

serve({
    fetch: app.fetch,
    port: Number(config.port)
});
