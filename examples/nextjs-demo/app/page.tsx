import Demo from '../components/Demo';

const REPO = 'https://github.com/SomehowLiving/onkey';

// `next dev` falls back to the backend's local port. A published build shows
// the login only when it was given a backend, so nobody meets a dead form.
const backendUrl =
  process.env.NEXT_PUBLIC_BACKEND_URL ||
  (process.env.NODE_ENV === 'development' ? 'http://localhost:3001' : '');

const usage = `import { OnkeyProvider, useOnkey } from '@onkey/sdk';

const { login, verifyOTP, address } = useOnkey();

const methodId = await login('you@example.com'); // emails a 6-digit code
await verifyOTP('you@example.com', code, methodId);
// address is now their smart account`;

export default function Home() {
  return (
    <main className="container">
      <h1>Onkey: email login for web3 apps, on your own servers</h1>
      <p className="lede">
        People sign in with a code sent to their email and get a smart contract wallet. No seed
        phrase and no browser extension. You run the backend and the database yourself.
      </p>
      <p className="links">
        <a href={REPO}>Code on GitHub</a>
        <a href="https://www.npmjs.com/package/@onkey/sdk">@onkey/sdk on npm</a>
        <a href="https://x.com/pnyk05/status/2001977326377341013">Post on X</a>
      </p>

      {backendUrl ? (
        <Demo backendUrl={backendUrl} />
      ) : (
        <section className="card">
          <h2>There&apos;s no hosted demo right now</h2>
          <p>
            The login needs an Onkey backend, and I&apos;m not running a public one. You can run
            the backend and this demo on your own machine with the <a href={`${REPO}/blob/main/SETUP.md`}>setup guide</a>.
          </p>
          <p>
            One catch: signing uses Lit&apos;s Datil test network, which Lit has been shutting down.
            Creating a wallet may fail until the code moves to their newer network.
          </p>
        </section>
      )}

      <h2>How a login works</h2>
      <ol>
        <li>Your app asks for an email address, and the backend sends a 6-digit code through Stytch.</li>
        <li>The right code starts a session and creates a signing key through Lit Protocol, so your server never holds the whole key.</li>
        <li>The user gets an ERC-4337 smart account. The demo is set up for Base Sepolia, a test network.</li>
      </ol>

      <h2>In your React app</h2>
      <pre><code>npm install @onkey/sdk</code></pre>
      <pre><code>{usage}</code></pre>

      <h2>What&apos;s in the repo</h2>
      <ul>
        <li>The React SDK, with a provider and a hook</li>
        <li>The backend: Fastify, Prisma and Postgres</li>
        <li>The smart account and its factory, in Solidity</li>
        <li>This page, as a Next.js example</li>
      </ul>

      <footer>
        MIT licensed. <a href="https://www.somehowliving.tech">Made by Nidhi Prajapati</a>
      </footer>
    </main>
  );
}
