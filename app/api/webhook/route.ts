import { NextRequest, NextResponse } from 'next/server';
import { kv } from '@vercel/kv';

/**
 * Webhook handler for Farcaster events
 * 
 * This endpoint receives events from Farcaster when users interact with the app
 * It processes these events and stores relevant data in our KV store
 * 
 * @param {NextRequest} request - The incoming webhook request
 * @returns {NextResponse} - Response to the webhook
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate the webhook signature
    // This is a placeholder for actual signature validation
    // In production, you should verify the signature from Farcaster
    
    // Process the webhook data
    const { event, data } = body;
    
    if (event === 'user.login') {
      // Store user login information
      await kv.set(`user:${data.fid}:lastLogin`, new Date().toISOString());
      await kv.incr(`user:${data.fid}:loginCount`);
      
      // Log the login event
      console.log(`User ${data.fid} logged in`);
    }
    
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Webhook error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

/**
 * Webhook configuration endpoint
 * 
 * This endpoint is used to verify the webhook URL during setup
 * 
 * @returns {NextResponse} - Response with webhook configuration
 */
export async function GET() {
  return NextResponse.json({
    name: 'Test Fixed Mini App Webhook',
    version: '1.0.0',
    description: 'Webhook endpoint for Test Fixed Mini App',
    supported_events: ['user.login', 'user.logout', 'cast.created']
  });
}

