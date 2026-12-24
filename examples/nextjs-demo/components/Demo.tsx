"use client";

import { useState } from 'react';
import { OnkeyProvider } from '@onkey/sdk';
import { baseSepolia } from 'viem/chains';
import AuthForm from './AuthForm';
import Dashboard from './Dashboard';

/** The working login. It needs a running Onkey backend, set at build time. */
export default function Demo({ backendUrl }: { backendUrl: string }) {
  const [step, setStep] = useState<'login' | 'dashboard'>('login');

  const onkeyConfig = {
    backendUrl,
    chain: baseSepolia,
    bundlerUrl: process.env.NEXT_PUBLIC_BUNDLER_URL || '',
    paymasterUrl: process.env.NEXT_PUBLIC_PAYMASTER_URL || '',
    factoryAddress: (process.env.NEXT_PUBLIC_FACTORY_ADDRESS || '0x0000000000000000000000000000000000000000') as `0x${string}`,
    entryPointAddress: ('0x0000000071727De22E5E9d8BAf0edAc6f37da032') as `0x${string}`,
  } as any;

  return (
    <OnkeyProvider config={onkeyConfig}>
      {step === 'login' && <AuthForm onVerified={() => setStep('dashboard')} />}
      {step === 'dashboard' && <Dashboard onLogout={() => setStep('login')} />}
    </OnkeyProvider>
  );
}
