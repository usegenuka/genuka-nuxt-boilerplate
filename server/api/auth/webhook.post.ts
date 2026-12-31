import { WEBHOOK_EVENTS } from '~~/config/constants';
import type { WebhookEvent } from '~~/types/company';

export default defineEventHandler(async (event) => {
  try {
    const body = readSignedWebhook((await readRawBody(event)) ?? '') as WebhookEvent | null;

    if (!body) {
      throw createError({
        statusCode: 401,
        statusMessage: 'Unauthorized',
        message: 'Invalid signature',
      });
    }

    console.log('Webhook received:', {
      type: body.type,
      companyId: body.company_id,
    });

    await processWebhook(body);

    // Return success response
    return {
      success: true,
      message: 'Webhook processed successfully',
    };

  } catch (error: any) {
    console.error('Webhook processing error:', {
      message: error.message,
      statusCode: error.statusCode,
    });

    throw createError({
      statusCode: error.statusCode || 500,
      statusMessage: 'Internal Server Error',
      message: error.message || 'Failed to process webhook',
    });
  }
});

/**
 * Process webhook based on event type
 */
async function processWebhook(event: WebhookEvent): Promise<void> {
  // const { CompanyService } = await import('~~/server/services/database/company.service');
  // Implement this
}
