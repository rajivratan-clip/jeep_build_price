import React from 'react';
import { useConfiguratorStore } from '../store';
import {
  vehicleModels,
  exteriorColors,
  wheelOptions,
  interiorOptions,
  packageOptions,
  powertrainOptions,
  transmissionOptions
} from '../data';
import { cn } from '../lib/utils';
import { Check, Info, ArrowLeft, MapPin, ClipboardList, ShieldCheck } from 'lucide-react';

export function Configurator() {
  const store = useConfiguratorStore();
  const model = vehicleModels.find(m => m.id === store.selectedModelId);
  const totalPrice = store.getTotalPrice();

  if (!model) return null;

  return (
    <div className="flex-1 w-full flex flex-col bg-white relative pb-32">

      {/* Top Navigation Bar */}
      <div className="sticky top-0 z-50 bg-white border-b border-gray-200">
        <div className="w-full px-4 flex justify-between items-center h-16">
          <div className="flex items-center gap-4">
            <button
              onClick={() => store.setView('selection')}
              className="text-sm font-medium flex items-center gap-2 hover:text-gray-600 uppercase tracking-widest"
            >
              <ArrowLeft className="w-4 h-4" />
              Change Vehicle
            </button>
            <div className="font-bold uppercase tracking-widest text-lg hidden sm:block">
              {model.name}
            </div>
          </div>

          {/* Sub-nav visible on larger screens */}
          <div className="hidden lg:flex items-center gap-6 text-sm font-bold uppercase tracking-widest">
            <a href="#exterior" className="hover:underline underline-offset-8">Exterior</a>
            <a href="#interior" className="hover:underline underline-offset-8">Interior</a>
            <a href="#packages" className="hover:underline underline-offset-8">Packages</a>
            <a href="#powertrain" className="hover:underline underline-offset-8">Powertrain</a>
            <a href="#summary" className="hover:underline underline-offset-8">Summary</a>
          </div>
        </div>
      </div>

      <div className="flex-1 w-full flex flex-col lg:flex-row relative">

        {/* Left Side: Sticky Vehicle Image */}
        <div className="w-full lg:w-1/2 lg:sticky lg:top-16 lg:h-[calc(100%-64px)] flex flex-col justify-start pt-12 lg:pt-24 px-4 lg:px-12 bg-white z-10 transition-all">
          <div className="relative aspect-video w-full max-w-full mx-auto">
            {/* Base vehicle image */}
            <img
              src={model.images?.[store.selectedColorId] || model.image}
              alt={model.name}
              className="w-full h-full object-contain absolute inset-0 mix-blend-multiply"
            />
          </div>
        </div>

        {/* Right Side: Scrollable Options */}
        <div className="w-full lg:w-1/2 px-4 sm:px-8 lg:px-16 py-12 space-y-24 scroll-smooth">

          {/* EXTERIOR */}
          <section id="exterior" className="scroll-mt-24">
            <h2 className="text-3xl font-bold uppercase tracking-widest mb-8">Exterior</h2>

            <div className="mb-12">
              <div className="flex justify-between mb-4">
                <h3 className="font-bold uppercase tracking-wider text-sm">Monotone Exterior Colors</h3>
              </div>
              <div className="text-sm font-medium mb-4">
                {exteriorColors.find(c => c.id === store.selectedColorId)?.name}
              </div>
              <div className="flex flex-wrap gap-6">
                {exteriorColors.map(color => (
                  <div key={color.id} className="flex flex-col items-center gap-2">
                    <button
                      onClick={() => store.setColor(color.id)}
                      className={cn(
                        "w-12 h-12 rounded-full border-2 focus:outline-none transition-all flex items-center justify-center",
                        store.selectedColorId === color.id ? "border-[#111] scale-110" : "border-gray-300 border-opacity-50 hover:border-gray-400"
                      )}
                      style={{ backgroundColor: color.hex }}
                      title={`${color.name} (+$${color.price})`}
                    >
                      {store.selectedColorId === color.id && <Check className={cn("w-5 h-5", color.hex === '#FFFFFF' ? 'text-black' : 'text-white')} />}
                    </button>
                    <div className="text-xs text-gray-500 font-medium">
                      {color.price === 0 ? 'Included' : `+$${color.price}`}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-bold uppercase tracking-wider text-sm mb-6">Wheels</h3>
              <div className="grid grid-cols-1 gap-4">
                {wheelOptions.map(wheel => (
                  <OptionCard
                    key={wheel.id}
                    selected={store.selectedWheelId === wheel.id}
                    onClick={() => store.setWheel(wheel.id)}
                    title={wheel.name}
                    price={wheel.price}
                    image={wheel.image}
                  />
                ))}
              </div>
            </div>

            <PackageGroup tab="exterior" />
          </section>

          {/* INTERIOR */}
          <section id="interior" className="scroll-mt-24">
            <h2 className="text-3xl font-bold uppercase tracking-widest mb-8">Interior</h2>
            <div className="relative aspect-video w-full mb-8 bg-black">
              <img
                src={interiorOptions.find(i => i.id === store.selectedInteriorId)?.image}
                alt="Interior"
                className="w-full h-full object-cover"
              />
            </div>

            <div>
              <h3 className="font-bold uppercase tracking-wider text-sm mb-4">Colors & Seats</h3>
              <div className="text-sm font-medium mb-4">
                {interiorOptions.find(i => i.id === store.selectedInteriorId)?.name}
              </div>
              <div className="grid grid-cols-1 gap-4">
                {interiorOptions.map(interior => (
                  <button
                    key={interior.id}
                    onClick={() => store.setInterior(interior.id)}
                    className={cn(
                      "flex items-center gap-4 p-4 border text-left transition-colors",
                      store.selectedInteriorId === interior.id ? "border-[#111] bg-gray-50" : "border-gray-200 hover:border-gray-400"
                    )}
                  >
                    <div
                      className="w-8 h-8 rounded-full border border-gray-300"
                      style={{ backgroundColor: interior.hex }}
                    />
                    <div className="flex-1">
                      <div className="font-bold text-sm">{interior.colorName}</div>
                      <div className="text-xs text-gray-500 mt-1">{interior.name}</div>
                    </div>
                    {store.selectedInteriorId === interior.id && <Check className="w-5 h-5" />}
                  </button>
                ))}
              </div>
            </div>

            <PackageGroup tab="interior" />
          </section>

          {/* PACKAGES */}
          <section id="packages" className="scroll-mt-24">
            <h2 className="text-3xl font-bold uppercase tracking-widest mb-8">Packages</h2>
            <PackageGroup tab="packages" />
          </section>

          {/* POWERTRAIN & SUMMARY PREVIEW */}
          <section id="powertrain" className="scroll-mt-24">
            <h2 className="text-3xl font-bold uppercase tracking-widest mb-8">Powertrain</h2>

            <div className="space-y-8">
              <div>
                <h3 className="font-bold text-sm uppercase mb-4 tracking-wider">Engine</h3>
                {powertrainOptions.map(opt => (
                  <OptionCard
                    key={opt.id}
                    selected={store.selectedPowertrainId === opt.id}
                    onClick={() => store.setPowertrain(opt.id)}
                    title={opt.name}
                    price={opt.price}
                    description={opt.description}
                  />
                ))}
              </div>
              <div>
                <h3 className="font-bold text-sm uppercase mb-4 tracking-wider">Transmission</h3>
                {transmissionOptions.map(opt => (
                  <OptionCard
                    key={opt.id}
                    selected={store.selectedTransmissionId === opt.id}
                    onClick={() => store.setTransmission(opt.id)}
                    title={opt.name}
                    price={opt.price}
                    description={opt.description}
                  />
                ))}
              </div>
            </div>
          </section>

          <section id="summary" className="scroll-mt-24 pt-12 pb-24 border-t-2 border-[#111]">
            <h2 className="text-4xl font-bold uppercase tracking-widest text-center mb-8">Summary</h2>
            <img src={model.images?.[store.selectedColorId] || model.image} alt="Summary" className="w-full max-w-lg mx-auto mb-8 mix-blend-multiply" />

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center divide-y sm:divide-y-0 sm:divide-x border-b pb-8 mb-8">
              <div className="pt-4 sm:pt-0">
                <div className="text-xs text-gray-500 uppercase tracking-wider mb-2">Net Price as Built</div>
                <div className="text-3xl font-bold">${totalPrice.toLocaleString()}</div>
              </div>
              <div className="pt-4 sm:pt-0">
                <div className="text-xs text-gray-500 uppercase tracking-wider mb-2">Est. Lease</div>
                <div className="text-3xl font-bold">${Math.round(totalPrice / 85)} <span className="text-sm font-normal">/mo</span></div>
              </div>
              <div className="pt-4 sm:pt-0">
                <div className="text-xs text-gray-500 uppercase tracking-wider mb-2">Est. Finance</div>
                <div className="text-3xl font-bold">${Math.round(totalPrice / 60)} <span className="text-sm font-normal">/mo</span></div>
              </div>
            </div>

            <div className="bg-gray-100 p-6 flex flex-col md:flex-row justify-between items-center gap-6">
              <div>
                <div className="text-2xl font-bold mb-1 flex items-center gap-2">
                  <MapPin className="w-5 h-5" /> 90210
                </div>
                <div className="text-xs text-gray-500">Delivery ZIP Code</div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
                <button className="bg-[#1e3d3b] hover:bg-[#162b29] text-white px-8 py-3 font-bold uppercase tracking-wider text-sm transition-colors">
                  Search Inventory
                </button>
                <button className="border-2 border-[#111] hover:bg-gray-100 text-[#111] px-8 py-3 font-bold uppercase tracking-wider text-sm transition-colors">
                  Start Custom Order
                </button>
              </div>
            </div>

            <div className="mt-12 bg-black text-white p-8">
              <h3 className="text-2xl font-bold uppercase tracking-widest text-center mb-8">Custom Order</h3>
              <p className="text-center text-gray-400 text-sm mb-8 max-w-xl mx-auto">
                Build the exact vehicle you want. Start your Custom Order with your local dealer online today.
              </p>
              <div className="flex flex-col md:flex-row justify-around gap-8 text-center">
                <div className="flex flex-col items-center">
                  <MapPin className="w-8 h-8 mb-4 opacity-80" />
                  <div className="font-bold text-sm uppercase tracking-wide">1. Pick Location</div>
                </div>
                <div className="flex flex-col items-center">
                  <ClipboardList className="w-8 h-8 mb-4 opacity-80" />
                  <div className="font-bold text-sm uppercase tracking-wide">2. Place Order</div>
                </div>
                <div className="flex flex-col items-center">
                  <ShieldCheck className="w-8 h-8 mb-4 text-[#1e3d3b]" />
                  <div className="font-bold text-sm uppercase tracking-wide">3. Take Delivery</div>
                </div>
              </div>
              <div className="mt-10 text-center">
                <button className="bg-[#1e3d3b] hover:bg-[#162b29] text-white px-8 py-3 font-bold uppercase tracking-wider text-sm transition-colors">
                  Select Dealer & Submit
                </button>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* Sticky Bottom Summary Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 lg:p-6 z-50 flex items-center justify-between shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.1)]">
        <div className="flex items-center gap-8">
          <div>
            <div className="text-xs text-gray-500 uppercase font-bold tracking-wider mb-0.5">Net Price</div>
            <div className="text-xl lg:text-2xl font-bold">${totalPrice.toLocaleString()}</div>
          </div>
          <div className="hidden sm:block border-l pl-8 border-gray-200">
            <div className="text-xs text-gray-500 uppercase font-bold tracking-wider mb-0.5">Est. Lease</div>
            <div className="text-lg lg:text-xl font-bold">${Math.round(totalPrice / 85)}<span className="text-sm font-normal text-gray-500">/mo</span></div>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <a href="#summary" className="hidden sm:block text-sm font-bold uppercase tracking-wider hover:text-gray-600 transition-colors">
            View Details
          </a>
          <a href="#summary" className="bg-[#1e3d3b] hover:bg-[#162b29] text-white px-6 lg:px-10 py-3 lg:py-4 font-bold uppercase tracking-wider text-sm transition-colors shadow-lg shadow-[#1e3d3b]/20">
            Summary
          </a>
        </div>
      </div>

    </div>
  );
}

function PackageGroup({ tab }: { tab: 'exterior' | 'interior' | 'packages' }) {
  const store = useConfiguratorStore();
  const options = packageOptions.filter(p => p.tab === tab);

  if (options.length === 0) return null;

  const categories = [...new Set(options.map(o => o.category || 'Other Options'))];

  return (
    <div className="space-y-8 mt-12">
      {categories.map(category => (
        <div key={category}>
          <h3 className="font-bold uppercase tracking-wider text-sm mb-4">{category}</h3>
          <div className="grid grid-cols-1 gap-4">
            {options.filter(o => (o.category || 'Other Options') === category).map(pkg => (
              <div
                key={pkg.id}
                className={cn(
                  "flex flex-col sm:flex-row border transition-all cursor-pointer relative overflow-hidden",
                  store.selectedPackages.includes(pkg.id) ? "border-[#111] bg-gray-50" : "border-gray-200 hover:border-gray-400"
                )}
                onClick={() => store.togglePackage(pkg.id)}
              >
                {pkg.image && (
                  <div className="w-full sm:w-32 shrink-0 bg-white border-b sm:border-b-0 sm:border-r border-gray-200 flex items-center justify-center p-4">
                    <img src={pkg.image} alt={pkg.name} className="w-full h-auto max-h-32 object-contain" />
                  </div>
                )}
                <div className="p-4 flex items-start gap-4 flex-1">
                  <div className="pt-1 shrink-0">
                    <div className={cn("w-5 h-5 border rounded-sm flex items-center justify-center transition-colors", store.selectedPackages.includes(pkg.id) ? "bg-[#111] border-[#111]" : "border-gray-400")}>
                      {store.selectedPackages.includes(pkg.id) && <Check className="w-3.5 h-3.5 text-white" />}
                    </div>
                  </div>
                  <div className="flex-1 w-full">
                    <div className="font-bold text-sm flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4">
                      {pkg.name}
                      <span className="text-sm font-medium text-gray-600 whitespace-nowrap">
                        {pkg.price === 0 ? 'Standard' : `+$${pkg.price.toLocaleString()}`}
                      </span>
                    </div>
                    {pkg.description && <div className="text-sm text-gray-600 mt-2">{pkg.description}</div>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function OptionCard({
  selected,
  onClick,
  title,
  price,
  image,
  description,
  hideCheckbox = false
}: {
  key?: string | number;
  selected: boolean;
  onClick: () => void;
  title: string;
  price: number;
  image?: string;
  description?: string;
  hideCheckbox?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex flex-col sm:flex-row w-full text-left border transition-all overflow-hidden relative",
        selected ? "border-[#111] bg-gray-50" : "border-gray-200 hover:border-gray-400",
        !hideCheckbox && "cursor-pointer"
      )}
    >
      {image && (
        <div className="w-full sm:w-28 shrink-0 bg-white border-b sm:border-b-0 sm:border-r border-gray-200 flex items-center justify-center p-4 sm:p-2">
          <img src={image} alt="" className="w-full h-auto max-h-32 sm:max-h-none object-contain" />
        </div>
      )}
      <div className="flex-1 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 w-full">
        <div>
          <div className="font-bold text-sm uppercase">{title}</div>
          {description && <div className="text-xs text-gray-600 mt-1">{description}</div>}
        </div>
        <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0 w-full sm:w-auto mt-2 sm:mt-0">
          <div className="text-sm font-medium whitespace-nowrap text-gray-600">
            {price === 0 ? 'Standard' : `+$${price.toLocaleString()}`}
          </div>
          {!hideCheckbox && (
            <div className={cn(
              "w-5 h-5 rounded-full border flex items-center justify-center transition-colors shrink-0",
              selected ? "bg-[#111] border-[#111]" : "border-gray-400"
            )}>
              {selected && <Check className="w-3 h-3 text-white" />}
            </div>
          )}
        </div>
      </div>
    </button>
  );
}
