    'use client';

    import { useMiniApp } from '@farcaster/miniapp-sdk';
    import { Identity } from '@coinbase/onchainkit/identity';

    export default function Home() {
      const { identity } = useMiniApp();

      return (
        <main className="flex min-h-screen flex-col items-center justify-center p-24">
          <h1 className="text-2xl font-bold mb-4">Farcaster Integration Demo</h1>
          {identity ? (
            <div className="text-center">
              <p>Connected as:</p>
              <Identity address={identity.fid ? `fc:${identity.fid}` : undefined} />
              <p className="mt-2">FID: {identity.fid}</p>
              <p>Username: {identity.username}</p>
            </div>
          ) : (
            <p>Not connected to Farcaster. Use the Farcaster app to connect.</p>
          )}
        </main>
      );
    }
  