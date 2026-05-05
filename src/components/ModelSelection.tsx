import React, { useState } from 'react';
import { vehicleModels, type DriveType, type SeatingType } from '../data';
import { useConfiguratorStore } from '../store';
import { Info, Check } from 'lucide-react';
import { cn } from '../lib/utils';

export function ModelSelection() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold uppercase tracking-widest text-[#111]">SELECT YOUR GRAND CHEROKEE</h1>
        <p className="text-sm text-gray-600 mt-2 max-w-3xl">
          Pricing and product availability may vary between website and dealer. Pricing shown is nonbinding and does not constitute an offer. All features and options may not be currently available. Please contact your dealer for updated vehicle pricing and product availability.
        </p>
      </div>

      <div className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center border-b pb-4 gap-4">
        <div className="text-sm font-medium text-gray-700">{vehicleModels.length} available models</div>
        <div className="flex bg-gray-100 p-1 rounded-sm gap-1">
          <button className="px-4 py-1.5 text-sm font-medium bg-white shadow-sm border border-gray-200">2025</button>
          <button className="px-4 py-1.5 text-sm font-medium text-gray-600">2026</button>
        </div>
      </div>

      <div className="bg-gray-100 py-3 text-center mb-8 text-sm font-medium flex items-center justify-center gap-2 cursor-pointer hover:bg-gray-200 transition-colors">
        <Info className="w-4 h-4" />
        Display Model Comparison
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {vehicleModels.map(model => (
          <ModelCard key={model.id} model={model} />
        ))}
      </div>
    </div>
  );
}

function ModelCard({ model }: { model: typeof vehicleModels[0] }) {
  const selectModel = useConfiguratorStore(state => state.selectModel);
  const [localSeating, setLocalSeating] = useState<SeatingType>(model.availableSeating.includes('3-row') ? '3-row' : '2-row');
  const [localDrive, setLocalDrive] = useState<DriveType>(model.availableDrive.includes('4x4') ? '4x4' : '4x2');

  const priceAdjustment = (localSeating === '3-row' ? 2000 : 0) + (localDrive === '4x4' ? 2000 : 0);
  const displayPrice = model.basePrice + priceAdjustment;
  
  // Just a simple calculation for display purposes
  const displayLease = model.baseLease + Math.round(priceAdjustment / 36);

  return (
    <div className="border border-gray-200 flex flex-col bg-white">
      <div className="p-6 flex-1">
        <h2 className="text-xl font-bold text-[#111]">{model.name}</h2>
        
        <div className="flex gap-6 mt-4 mb-6">
          <div>
            <div className="text-xs text-gray-500 mb-1">MSRP* starting at</div>
            <div className="text-2xl font-semibold text-[#111]">${displayPrice.toLocaleString()}</div>
          </div>
          <div>
            <div className="text-xs text-gray-500 mb-1 flex items-center gap-1">Lease estimate <Info className="w-3 h-3"/></div>
            <div className="text-2xl font-semibold text-[#111] flex items-baseline gap-1">
              ${displayLease}
              <span className="text-xs font-normal text-gray-500">monthly<br/>for 36 mo.</span>
            </div>
          </div>
        </div>

        <img src={model.image} alt={model.name} className="w-full h-auto object-contain aspect-video mb-6" />

        <div className="space-y-6">
          <div>
            <div className="text-sm font-bold text-[#111] mb-2 uppercase">Seating</div>
            {model.availableSeating.length > 1 ? (
              <div className="flex border border-gray-300 rounded-sm overflow-hidden">
                <button
                  className={cn("flex-1 py-2 text-sm font-medium transition-colors", localSeating === '3-row' ? 'bg-[#4B4E4D] text-white' : 'bg-white text-gray-700 hover:bg-gray-50')}
                  onClick={() => setLocalSeating('3-row')}
                >
                  3-row
                </button>
                <button
                  className={cn("flex-1 py-2 text-sm font-medium transition-colors", localSeating === '2-row' ? 'bg-[#4B4E4D] text-white' : 'bg-white text-gray-700 hover:bg-gray-50')}
                  onClick={() => setLocalSeating('2-row')}
                >
                  2-row
                </button>
              </div>
            ) : (
              <div className="text-sm text-gray-700 py-2">Available only in {model.availableSeating[0]}</div>
            )}
          </div>

          <div>
            <div className="text-sm font-bold text-[#111] mb-2 uppercase">Drive</div>
            {model.availableDrive.length > 1 ? (
              <div className="flex border border-gray-300 rounded-sm overflow-hidden">
                <button
                  className={cn("flex-1 py-2 text-sm font-medium transition-colors", localDrive === '4x4' ? 'bg-[#4B4E4D] text-white' : 'bg-white text-gray-700 hover:bg-gray-50')}
                  onClick={() => setLocalDrive('4x4')}
                >
                  4x4
                </button>
                <button
                  className={cn("flex-1 py-2 text-sm font-medium transition-colors", localDrive === '4x2' ? 'bg-[#4B4E4D] text-white' : 'bg-white text-gray-700 hover:bg-gray-50')}
                  onClick={() => setLocalDrive('4x2')}
                >
                  4x2
                </button>
              </div>
            ) : (
              <div className="text-sm text-gray-700 py-2">Available only in {model.availableDrive[0]}</div>
            )}
          </div>
        </div>
      </div>

      <div className="p-4 bg-white border-t border-gray-100">
        <button 
          onClick={() => selectModel(model.id, localSeating, localDrive)}
          className="w-full bg-[#1e3d3b] hover:bg-[#162b29] text-white font-bold py-3 px-4 uppercase tracking-wider transition-colors flex items-center justify-center gap-2"
        >
          Build
          <svg width="6" height="10" viewBox="0 0 6 10" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M1 9L5 5L1 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>
    </div>
  );
}
