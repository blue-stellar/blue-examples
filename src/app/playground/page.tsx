'use client';

import React from 'react';
import { Header } from '../../components/Header';
import { SiteFooter } from '../../components/SiteFooter';
import { PageIntro } from '../../components/PageIntro';
import { ButtonCustomizer } from '../../components/ButtonCustomizer';

export default function PlaygroundPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 sm:px-6">
        <PageIntro crumb="button studio" title="Button studio">
          Shape the connect button, try it in different states, open the real modal with your theme, then copy the code
          for React, Tailwind or CSS variables.
        </PageIntro>

        <ButtonCustomizer />
      </main>

      <SiteFooter />
    </div>
  );
}
