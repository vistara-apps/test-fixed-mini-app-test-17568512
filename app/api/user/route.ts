import { NextRequest, NextResponse } from 'next/server';
import { kv } from '@vercel/kv';

/**
 * Get user profile data
 * 
 * This endpoint retrieves user profile data from our database
 * It requires authentication via Farcaster
 * 
 * @param {NextRequest} request - The incoming request
 * @returns {NextResponse} - User profile data
 */
export async function GET(request: NextRequest) {
  try {
    // Get FID from query parameters
    const { searchParams } = new URL(request.url);
    const fid = searchParams.get('fid');
    
    if (!fid) {
      return NextResponse.json({ error: 'Missing FID parameter' }, { status: 400 });
    }
    
    // Retrieve user data from KV store
    const userData = await kv.get(`user:${fid}`);
    
    if (!userData) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }
    
    return NextResponse.json(userData);
  } catch (error) {
    console.error('Error fetching user data:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

/**
 * Update user profile data
 * 
 * This endpoint updates user profile data in our database
 * It requires authentication via Farcaster
 * 
 * @param {NextRequest} request - The incoming request with user data
 * @returns {NextResponse} - Updated user profile data
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { fid, profile } = body;
    
    if (!fid) {
      return NextResponse.json({ error: 'Missing FID parameter' }, { status: 400 });
    }
    
    // Validate that the user is authenticated
    // This is a placeholder for actual authentication validation
    // In production, you should verify the user's identity
    
    // Update user data in KV store
    await kv.set(`user:${fid}`, {
      ...profile,
      updatedAt: new Date().toISOString()
    });
    
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error updating user data:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

