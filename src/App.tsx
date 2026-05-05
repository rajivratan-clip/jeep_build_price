/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useConfiguratorStore } from './store';
import { ModelSelection } from './components/ModelSelection';
import { Configurator } from './components/Configurator';

function GlobalHeader() {
  return (
    <header className="bg-black text-white h-16 flex items-center justify-between px-4 sm:px-8">
      <div className="flex items-center gap-8">
        <div className="font-bold text-2xl tracking-tighter uppercase cursor-pointer">JEEP<span className="text-sm align-top">&reg;</span></div>
        <nav className="hidden md:flex gap-6 text-xs font-bold uppercase tracking-widest mt-1">
          <a href="#" className="hover:text-gray-300">Vehicles</a>
          <a href="#" className="hover:text-gray-300">Shopping Tools</a>
          <a href="#" className="hover:text-gray-300">Capability</a>
          <a href="#" className="hover:text-gray-300">Electrification</a>
        </nav>
      </div>
      <div className="flex items-center gap-6 text-xs font-bold uppercase tracking-widest mt-1">
        <a href="#" className="hidden sm:inline hover:text-gray-300">Find A Dealer</a>
        <a href="#" className="hidden sm:inline hover:text-gray-300">Shop Online</a>
      </div>
    </header>
  );
}

export default function App() {
  const view = useConfiguratorStore(state => state.view);

  return (
    <div className="font-sans antialiased text-[#111] flex-1 flex flex-col w-full h-full">
      <GlobalHeader />
      <main className="flex-1 w-full flex flex-col relative">
        {view === 'selection' ? <ModelSelection /> : <Configurator />}
      </main>
    </div>
  );
}
