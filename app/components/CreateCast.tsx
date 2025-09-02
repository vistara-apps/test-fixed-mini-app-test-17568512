'use client';

import { useState } from 'react';
import { useMiniApp } from '@farcaster/miniapp-sdk';

/**
 * CreateCast Component
 * 
 * Allows users to create new Farcaster casts
 * 
 * @returns {JSX.Element} The rendered component
 */
export default function CreateCast() {
  const { identity } = useMiniApp();
  const [castText, setCastText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const maxLength = 320; // Farcaster cast max length

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!identity) {
      setError('You must be connected to Farcaster to cast');
      return;
    }
    
    if (!castText.trim()) {
      setError('Cast cannot be empty');
      return;
    }
    
    if (castText.length > maxLength) {
      setError(`Cast exceeds maximum length of ${maxLength} characters`);
      return;
    }
    
    try {
      setIsSubmitting(true);
      setError(null);
      
      // In a real app, you would submit to an API
      // const response = await fetch('/api/casts', {
      //   method: 'POST',
      //   headers: {
      //     'Content-Type': 'application/json',
      //   },
      //   body: JSON.stringify({
      //     text: castText,
      //     fid: identity.fid
      //   }),
      // });
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Reset form and show success message
      setCastText('');
      setSuccess(true);
      
      // Hide success message after 3 seconds
      setTimeout(() => {
        setSuccess(false);
      }, 3000);
    } catch (err) {
      console.error('Error creating cast:', err);
      setError('Failed to create cast. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!identity) {
    return null; // Don't show the component if not connected
  }

  return (
    <div className="w-full max-w-2xl bg-gray-800 rounded-lg p-4 mb-6">
      <h2 className="text-xl font-bold mb-2">Create Cast</h2>
      <form onSubmit={handleSubmit}>
        <textarea
          value={castText}
          onChange={(e) => setCastText(e.target.value)}
          placeholder="What's on your mind?"
          className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white resize-none"
          rows={3}
          maxLength={maxLength}
          disabled={isSubmitting}
        />
        <div className="flex justify-between items-center mt-2">
          <span className={`text-sm ${castText.length > maxLength ? 'text-red-500' : 'text-gray-400'}`}>
            {castText.length}/{maxLength}
          </span>
          <button
            type="submit"
            className="px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-md text-white font-medium disabled:opacity-50"
            disabled={isSubmitting || castText.length > maxLength || !castText.trim()}
          >
            {isSubmitting ? 'Casting...' : 'Cast'}
          </button>
        </div>
        {error && (
          <p className="mt-2 text-red-500 text-sm">{error}</p>
        )}
        {success && (
          <p className="mt-2 text-green-500 text-sm">Cast created successfully!</p>
        )}
      </form>
    </div>
  );
}

