import { Context } from 'hono';
import { LineService } from '../../application/services/lineService';
import { WebhookEvent } from '@line/bot-sdk';

export class WebhookController {
    private lineService: LineService;

    constructor(lineService: LineService) {
        this.lineService = lineService;
    }

    async handle(c: Context) {
        const signature = c.req.header('x-line-signature');
        if (!signature) {
            return c.json({ message: 'Missing signature' }, 401);
        }

        try {
            const body = await c.req.json();
            const events: WebhookEvent[] = body.events;

            // Process all events in parallel
            await Promise.all(
                events.map(event => this.lineService.handleEvent(event))
            );

            return c.json({ message: 'OK' });
        } catch (e) {
            console.error(e);
            return c.json({ message: 'Error' }, 500);
        }
    }
}
