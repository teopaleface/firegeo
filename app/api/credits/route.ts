import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { getAutumn } from '@/lib/autumn';
import { AuthenticationError, ExternalServiceError, handleApiError } from '@/lib/api-errors';
import { FEATURE_ID_MESSAGES } from '@/config/constants';

export async function GET(request: NextRequest) {
  try {
    // Get the session
    const sessionResponse = await auth.api.getSession({
      headers: request.headers,
    });

    if (!sessionResponse?.user) {
      throw new AuthenticationError('Please log in to view your credits');
    }

    // Check feature access for messages
    const access = await getAutumn().check({
      customer_id: sessionResponse.user.id,
      feature_id: FEATURE_ID_MESSAGES,
    });

    return NextResponse.json({
      allowed: access.data?.allowed || false,
      balance: access.data?.balance || 0,
    });
  } catch (error) {
    return handleApiError(error);
  }
}