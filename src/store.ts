import { create } from 'zustand';
import { 
  vehicleModels, 
  exteriorColors, 
  wheelOptions, 
  interiorOptions, 
  packageOptions,
  powertrainOptions,
  transmissionOptions,
  type DriveType,
  type SeatingType
} from './data';

interface ConfiguratorState {
  view: 'selection' | 'configurator';
  selectedModelId: string | null;
  seating: SeatingType;
  drive: DriveType;
  selectedColorId: string;
  selectedWheelId: string;
  selectedInteriorId: string;
  selectedPackages: string[];
  selectedPowertrainId: string;
  selectedTransmissionId: string;
  
  // Actions
  setView: (view: 'selection' | 'configurator') => void;
  selectModel: (id: string, initialSeating?: SeatingType, initialDrive?: DriveType) => void;
  setSeating: (seating: SeatingType) => void;
  setDrive: (drive: DriveType) => void;
  setColor: (id: string) => void;
  setWheel: (id: string) => void;
  setInterior: (id: string) => void;
  togglePackage: (id: string) => void;
  setPowertrain: (id: string) => void;
  setTransmission: (id: string) => void;
  
  // Computed (accessed via function or we can calculate in a hook)
  getTotalPrice: () => number;
}

export const useConfiguratorStore = create<ConfiguratorState>((set, get) => ({
  view: 'selection',
  selectedModelId: null,
  seating: '2-row',
  drive: '4x2',
  selectedColorId: exteriorColors[0].id,
  selectedWheelId: wheelOptions[0].id,
  selectedInteriorId: interiorOptions[0].id,
  selectedPackages: [],
  selectedPowertrainId: powertrainOptions[0].id,
  selectedTransmissionId: transmissionOptions[0].id,

  setView: (view) => set({ view }),
  
  selectModel: (id, initialSeating, initialDrive) => {
    const model = vehicleModels.find(m => m.id === id);
    if (!model) return;
    
    // Default to the provided or the first available option for the model
    const newSeating = initialSeating && model.availableSeating.includes(initialSeating) 
      ? initialSeating 
      : model.availableSeating[0];
      
    const newDrive = initialDrive && model.availableDrive.includes(initialDrive)
      ? initialDrive
      : model.availableDrive[0];
      
    set({
      selectedModelId: id,
      view: 'configurator',
      seating: newSeating,
      drive: newDrive,
      // Reset options when changing models (simplification)
      selectedColorId: exteriorColors[0].id,
      selectedWheelId: wheelOptions[0].id,
      selectedInteriorId: interiorOptions[0].id,
      selectedPackages: [],
      selectedPowertrainId: powertrainOptions[0].id,
      selectedTransmissionId: transmissionOptions[0].id,
    });
  },
  
  setSeating: (seating) => set({ seating }),
  setDrive: (drive) => set({ drive }),
  setColor: (id) => set({ selectedColorId: id }),
  setWheel: (id) => set({ selectedWheelId: id }),
  setInterior: (id) => set({ selectedInteriorId: id }),
  setPowertrain: (id) => set({ selectedPowertrainId: id }),
  setTransmission: (id) => set({ selectedTransmissionId: id }),
  
  togglePackage: (id) => set((state) => {
    const pkgs = state.selectedPackages;
    if (pkgs.includes(id)) {
      return { selectedPackages: pkgs.filter(pId => pId !== id) };
    } else {
      return { selectedPackages: [...pkgs, id] };
    }
  }),
  
  getTotalPrice: () => {
    const state = get();
    let total = 0;
    
    const model = vehicleModels.find(m => m.id === state.selectedModelId);
    if (model) total += model.basePrice;
    
    const color = exteriorColors.find(c => c.id === state.selectedColorId);
    if (color) total += color.price;
    
    const wheel = wheelOptions.find(w => w.id === state.selectedWheelId);
    if (wheel) total += wheel.price;
    
    const interior = interiorOptions.find(i => i.id === state.selectedInteriorId);
    if (interior) total += interior.price;
    
    state.selectedPackages.forEach(pkgId => {
      const pkg = packageOptions.find(p => p.id === pkgId);
      if (pkg) total += pkg.price;
    });

    const powertrain = powertrainOptions.find(p => p.id === state.selectedPowertrainId);
    if (powertrain) total += powertrain.price;

    const transmission = transmissionOptions.find(t => t.id === state.selectedTransmissionId);
    if (transmission) total += transmission.price;
    
    // Add destination fee
    total += 1795; // Jeep standard destination charge
    
    // Add upcharges for 3-row or 4x4
    if (state.seating === '3-row') total += 2000;
    if (state.drive === '4x4') total += 2000;
    
    return total;
  }
}));
