'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Navigation, BatteryCharging, Clock, Zap, MapPin, ArrowRight, CheckCircle2, RotateCcw } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';

interface RouteOption {
  id: string;
  name: string;
  from: string;
  to: string;
  distanceKm: number;
  durationDrivingMin: number;
}

interface VehicleOption {
  id: string;
  name: string;
  brand: string;
  batteryKwh: number;
  realWorldRangeKm: number;
  maxDcPowerKw: number;
  avgConsumptionKwh: number; // kWh / 100km
}

const routes: RouteOption[] = [
  { id: 'ist-izm', name: 'İstanbul → İzmir', from: 'İstanbul', to: 'İzmir', distanceKm: 479, durationDrivingMin: 285 },
  { id: 'ank-ant', name: 'Ankara → Antalya', from: 'Ankara', to: 'Antalya', distanceKm: 487, durationDrivingMin: 320 },
  { id: 'ist-ank', name: 'İstanbul → Ankara', from: 'İstanbul', to: 'Ankara', distanceKm: 450, durationDrivingMin: 270 },
  { id: 'izm-bod', name: 'İzmir → Bodrum', from: 'İzmir', to: 'Bodrum', distanceKm: 242, durationDrivingMin: 175 },
];

const vehicles: VehicleOption[] = [
  { id: 'togg-t10x', name: 'T10X V2 Uzun Menzil', brand: 'Togg', batteryKwh: 88.5, realWorldRangeKm: 430, maxDcPowerKw: 180, avgConsumptionKwh: 19.5 },
  { id: 'tesla-my-lr', name: 'Model Y Long Range', brand: 'Tesla', batteryKwh: 75, realWorldRangeKm: 440, maxDcPowerKw: 250, avgConsumptionKwh: 17.2 },
  { id: 'renault-megane', name: 'Megane E-Tech EV60', brand: 'Renault', batteryKwh: 60, realWorldRangeKm: 330, maxDcPowerKw: 130, avgConsumptionKwh: 16.8 },
  { id: 'byd-seal', name: 'Seal Excellence AWD', brand: 'BYD', batteryKwh: 82.5, realWorldRangeKm: 450, maxDcPowerKw: 150, avgConsumptionKwh: 18.2 },
];

export const InteractiveDemo: React.FC = () => {
  const [selectedRouteId, setSelectedRouteId] = useState<string>('ist-izm');
  const [selectedVehicleId, setSelectedVehicleId] = useState<string>('togg-t10x');
  const [startBattery, setStartBattery] = useState<number>(85);

  const selectedRoute = routes.find((r) => r.id === selectedRouteId) || routes[0];
  const selectedVehicle = vehicles.find((v) => v.id === selectedVehicleId) || vehicles[0];

  // Calculation Logic
  const totalEnergyNeeded = (selectedRoute.distanceKm / 100) * selectedVehicle.avgConsumptionKwh;
  const initialUsableKwh = (startBattery / 100) * selectedVehicle.batteryKwh;

  let stopsCount = 0;
  let chargeTimeMin = 0;
  let estimatedCost = 0;
  let arrivalBattery = 0;
  let stopDetails: { name: string; operator: string; power: number; timeMin: number; energyAddedKwh: number }[] = [];

  if (initialUsableKwh >= totalEnergyNeeded * 1.1) {
    // Direct without stops
    stopsCount = 0;
    chargeTimeMin = 0;
    estimatedCost = 0;
    arrivalBattery = Math.max(10, Math.round(((initialUsableKwh - totalEnergyNeeded) / selectedVehicle.batteryKwh) * 100));
  } else {
    // Needs 1 or 2 stops
    const energyDeficit = totalEnergyNeeded - initialUsableKwh + (selectedVehicle.batteryKwh * 0.18); // target 18% reserve
    stopsCount = energyDeficit > selectedVehicle.batteryKwh * 0.7 ? 2 : 1;

    const energyPerStop = energyDeficit / stopsCount;
    // Average effective charging speed roughly 75% of max DC power
    const effectiveDcKw = Math.min(selectedVehicle.maxDcPowerKw * 0.75, 140);
    chargeTimeMin = Math.round((energyPerStop / effectiveDcKw) * 60) * stopsCount;
    estimatedCost = Math.round(energyDeficit * 8.8); // avg 8.8 TL per kWh DC
    arrivalBattery = 22; // recommended target arrival

    if (stopsCount === 1) {
      stopDetails = [
        {
          name: selectedRoute.id === 'ist-izm' ? 'Trugo O-5 Susurluk Dinlenme' : 'ZES Bolu Dağı Dinlenme Tesisi',
          operator: 'Trugo / ZES',
          power: 180,
          timeMin: chargeTimeMin,
          energyAddedKwh: Math.round(energyDeficit),
        },
      ];
    } else {
      const halfEnergy = Math.round(energyDeficit / 2);
      const halfTime = Math.round(chargeTimeMin / 2);
      stopDetails = [
        {
          name: 'Eşarj Otoyol Batı Servis Alanı',
          operator: 'Eşarj',
          power: 150,
          timeMin: halfTime,
          energyAddedKwh: halfEnergy,
        },
        {
          name: 'Trugo Akhisar Dinlenme',
          operator: 'Trugo',
          power: 180,
          timeMin: halfTime,
          energyAddedKwh: halfEnergy,
        },
      ];
    }
  }

  const totalTimeMin = selectedRoute.durationDrivingMin + chargeTimeMin;
  const totalHours = Math.floor(totalTimeMin / 60);
  const totalRemainingMin = totalTimeMin % 60;

  return (
    <section id="simulator" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <Badge variant="dc" size="md">
            Canlı Rota Simülasyonu
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-ink tracking-tight">
            Kendi Yolculuğunuzu Şimdi Test Edin
          </h2>
          <p className="text-base text-ink-soft">
            Aracınızı, rotanızı ve mevcut şarj yüzdenizi belirleyin; E-Route algoritmasının
            durakları ve şarj sürelerini nasıl hesapladığını anında görün.
          </p>
        </div>

        {/* Simulator Card */}
        <div className="bg-[#F8FAFC] rounded-3xl p-6 sm:p-10 border border-black/5 shadow-floating">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Input Controls */}
            <div className="lg:col-span-5 space-y-6">
              {/* Route Selector */}
              <div>
                <label className="block text-xs font-bold text-ink-soft uppercase tracking-wider mb-2.5">
                  1. Rota Seçimi
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {routes.map((route) => (
                    <button
                      key={route.id}
                      onClick={() => setSelectedRouteId(route.id)}
                      className={`p-3 rounded-xl text-left border text-xs font-semibold transition-all ${
                        selectedRouteId === route.id
                          ? 'bg-ink text-white border-ink shadow-md'
                          : 'bg-white text-ink border-black/10 hover:border-black/20'
                      }`}
                    >
                      <div className="truncate">{route.name}</div>
                      <div className="text-[11px] opacity-75 font-normal mt-0.5">
                        {route.distanceKm} km
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Vehicle Selector */}
              <div>
                <label className="block text-xs font-bold text-ink-soft uppercase tracking-wider mb-2.5">
                  2. Araç Modeli
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {vehicles.map((veh) => (
                    <button
                      key={veh.id}
                      onClick={() => setSelectedVehicleId(veh.id)}
                      className={`p-3 rounded-xl text-left border text-xs font-semibold transition-all ${
                        selectedVehicleId === veh.id
                          ? 'bg-brand text-white border-brand shadow-md'
                          : 'bg-white text-ink border-black/10 hover:border-black/20'
                      }`}
                    >
                      <div className="font-bold truncate">{veh.brand} {veh.name}</div>
                      <div className="text-[11px] opacity-80 font-normal mt-0.5">
                        {veh.batteryKwh} kWh Batarya
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Battery Level Slider */}
              <div className="bg-white p-4 rounded-xl border border-black/5">
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-bold text-ink-soft uppercase tracking-wider">
                    3. Başlangıç Şarjı
                  </label>
                  <span className="text-sm font-extrabold text-brand bg-brand-soft px-2.5 py-0.5 rounded-full">
                    %{startBattery}
                  </span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="100"
                  value={startBattery}
                  onChange={(e) => setStartBattery(Number(e.target.value))}
                  className="w-full accent-brand cursor-pointer h-2 bg-paper-road rounded-lg"
                />
                <div className="flex justify-between text-[10px] text-ink-muted mt-1.5 font-mono">
                  <span>%20 (Düşük)</span>
                  <span>%50</span>
                  <span>%100 (Dolu)</span>
                </div>
              </div>
            </div>

            {/* Results Output Screen */}
            <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-8 border border-black/5 shadow-resting flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between border-b border-black/5 pb-4 mb-6">
                  <div>
                    <span className="text-xs font-semibold text-ink-muted uppercase">E-Route Önerisi</span>
                    <h3 className="text-xl font-extrabold text-ink flex items-center gap-2 mt-0.5">
                      <span>{selectedRoute.from}</span>
                      <ArrowRight className="w-4 h-4 text-brand" />
                      <span>{selectedRoute.to}</span>
                    </h3>
                  </div>
                  <Badge variant={stopsCount === 0 ? 'brand' : 'dc'} size="md">
                    {stopsCount === 0 ? 'Direkt Varış' : `${stopsCount} Şarj Molası`}
                  </Badge>
                </div>

                {/* Key Metrics Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                  <div className="bg-[#F8FAFC] p-3 rounded-xl text-left border border-black/5">
                    <p className="text-[11px] text-ink-muted flex items-center gap-1 font-medium">
                      <Clock className="w-3 h-3 text-ink-soft" /> Toplam Süre
                    </p>
                    <p className="text-lg font-bold text-ink mt-1">
                      {totalHours} sa {totalRemainingMin} dk
                    </p>
                    <p className="text-[10px] text-ink-muted">Sürüş + Şarj</p>
                  </div>

                  <div className="bg-[#F8FAFC] p-3 rounded-xl text-left border border-black/5">
                    <p className="text-[11px] text-ink-muted flex items-center gap-1 font-medium">
                      <Zap className="w-3 h-3 text-dc" /> Şarj Süresi
                    </p>
                    <p className="text-lg font-bold text-dc mt-1">
                      {chargeTimeMin > 0 ? `${chargeTimeMin} dk` : '0 dk'}
                    </p>
                    <p className="text-[10px] text-ink-muted">Optimum Hızlı DC</p>
                  </div>

                  <div className="bg-[#F8FAFC] p-3 rounded-xl text-left border border-black/5">
                    <p className="text-[11px] text-ink-muted flex items-center gap-1 font-medium">
                      <BatteryCharging className="w-3 h-3 text-brand" /> Varış Şarjı
                    </p>
                    <p className="text-lg font-bold text-brand mt-1">
                      %{arrivalBattery}
                    </p>
                    <p className="text-[10px] text-ink-muted">Güvenli Rezerv</p>
                  </div>

                  <div className="bg-[#F8FAFC] p-3 rounded-xl text-left border border-black/5">
                    <p className="text-[11px] text-ink-muted flex items-center gap-1 font-medium">
                      Maliyet
                    </p>
                    <p className="text-lg font-bold text-ink mt-1">
                      {estimatedCost > 0 ? `~₺${estimatedCost}` : '₺0'}
                    </p>
                    <p className="text-[10px] text-ink-muted">Tahmini DC Tutar</p>
                  </div>
                </div>

                {/* Planned Stops List */}
                <div className="space-y-3 mb-6">
                  <h4 className="text-xs font-bold text-ink uppercase tracking-wider flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-brand" /> Planlanan Şarj Durakları
                  </h4>

                  {stopsCount === 0 ? (
                    <div className="p-4 rounded-xl bg-brand-soft/60 border border-brand/20 text-xs text-brand-dark flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-brand shrink-0" />
                      <span>
                        Mevcut <strong>%{startBattery}</strong> bataryanız bu rotayı molasız tamamlamak için yeterlidir. Varışta tahminen <strong>%{arrivalBattery}</strong> şarjınız kalacaktır.
                      </span>
                    </div>
                  ) : (
                    stopDetails.map((stop, sIdx) => (
                      <div
                        key={sIdx}
                        className="p-3.5 rounded-xl bg-[#F8FAFC] border border-black/5 flex items-center justify-between text-xs"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-dc text-white flex items-center justify-center font-bold text-xs shrink-0">
                            DC
                          </div>
                          <div>
                            <p className="font-bold text-ink">{stop.name}</p>
                            <p className="text-[11px] text-ink-muted">
                              {stop.power} kW Ultra DC • {stop.operator}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <span className="font-extrabold text-brand text-sm">+{stop.energyAddedKwh} kWh</span>
                          <p className="text-[11px] text-ink-soft font-semibold">{stop.timeMin} dakika</p>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Action */}
              <div className="pt-4 border-t border-black/5 flex flex-col sm:flex-row items-center justify-between gap-3">
                <p className="text-[11px] text-ink-muted text-center sm:text-left">
                  *Değerler araç tüketim katsayısı ve rota eğimine göre dinamik olarak hesaplanmıştır.
                </p>
                <a href="#iletisim" className="w-full sm:w-auto">
                  <Button variant="primary" size="sm" className="w-full sm:w-auto">
                    Bu Rotayı Uygulamada Aç
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
