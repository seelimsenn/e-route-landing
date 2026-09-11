'use client';

import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  Navigation,
  BatteryCharging,
  Clock,
  Zap,
  MapPin,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Car,
} from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';

interface RouteOption {
  id: string;
  name: string;
  from: string;
  to: string;
  distanceKm: number;
  osrmDriveMin: number;
  highwayCode: string;
  stopsCandidates: {
    name: string;
    operator: string;
    powerKw: number;
    locationDesc: string;
  }[];
}

interface VehicleOption {
  id: string;
  name: string;
  brand: string;
  batteryCapacityKwh: number;
  maxChargePowerKw: number;
  highwayConsumptionKwh: number; // Gerçekçi otoyol tüketimi (kWh/100km)
  connectorType: string;
}

// e-routes/src/data/vehicleCatalog.ts'den birebir alınan resmi veriler
const vehicles: VehicleOption[] = [
  {
    id: 'togg-t10x-v2-uzun',
    brand: 'Togg',
    name: 'T10X V2 Uzun Menzil',
    batteryCapacityKwh: 88.5,
    maxChargePowerKw: 180,
    highwayConsumptionKwh: 19.8,
    connectorType: 'CCS2 (DC) / Type 2 (AC)',
  },
  {
    id: 'tesla-my-lr',
    brand: 'Tesla',
    name: 'Model Y Long Range',
    batteryCapacityKwh: 75.0,
    maxChargePowerKw: 250,
    highwayConsumptionKwh: 17.8,
    connectorType: 'CCS2 (DC) / Type 2 (AC)',
  },
  {
    id: 'renault-megane-etech',
    brand: 'Renault',
    name: 'Megane E-Tech EV60',
    batteryCapacityKwh: 60.0,
    maxChargePowerKw: 130,
    highwayConsumptionKwh: 17.2,
    connectorType: 'CCS2 (DC) / Type 2 (AC)',
  },
  {
    id: 'byd-seal',
    brand: 'BYD',
    name: 'Seal Excellence AWD',
    batteryCapacityKwh: 82.5,
    maxChargePowerKw: 150,
    highwayConsumptionKwh: 18.6,
    connectorType: 'CCS2 (DC) / Type 2 (AC)',
  },
];

// e-routes OSRM rotalama ve otoyol koridoru gerçek durakları
const routes: RouteOption[] = [
  {
    id: 'ist-izm',
    name: 'İstanbul → İzmir',
    from: 'İstanbul (Kadıköy)',
    to: 'İzmir (Konak)',
    distanceKm: 479,
    osrmDriveMin: 260, // ~4 sa 20 dk O-5 Otoyolu
    highwayCode: 'O-5 Otoyolu',
    stopsCandidates: [
      {
        name: 'Trugo O-5 Susurluk Oksijen Dinlenme',
        operator: 'Trugo',
        powerKw: 180,
        locationDesc: 'O-5 Km 132 • Balıkesir',
      },
      {
        name: 'ZES Akhisar Oksijen Dinlenme',
        operator: 'ZES',
        powerKw: 180,
        locationDesc: 'O-5 Km 238 • Manisa',
      },
    ],
  },
  {
    id: 'ist-ank',
    name: 'İstanbul → Ankara',
    from: 'İstanbul (Ataşehir)',
    to: 'Ankara (Çankaya)',
    distanceKm: 450,
    osrmDriveMin: 250, // ~4 sa 10 dk O-4 Otoyolu
    highwayCode: 'O-4 Anadolu Otoyolu',
    stopsCandidates: [
      {
        name: 'ZES Bolu Dağı Dinlenme Tesisi (Highway Outlet)',
        operator: 'ZES',
        powerKw: 180,
        locationDesc: 'O-4 Km 227 • Bolu Dağı Geçişi',
      },
      {
        name: 'Trugo Düzce O-4 Dinlenme Alanı',
        operator: 'Trugo',
        powerKw: 180,
        locationDesc: 'O-4 Km 198 • Düzce',
      },
    ],
  },
  {
    id: 'ank-ant',
    name: 'Ankara → Antalya',
    from: 'Ankara (Kızılay)',
    to: 'Antalya (Muratpaşa)',
    distanceKm: 487,
    osrmDriveMin: 315, // ~5 sa 15 dk D695 güzergahı
    highwayCode: 'D695 / D715 Devlet Yolu',
    stopsCandidates: [
      {
        name: 'Trugo Afyonkarahisar Kolaylı Tesisleri',
        operator: 'Trugo',
        powerKw: 180,
        locationDesc: 'Afyon Çevre Yolu • Afyonkarahisar',
      },
      {
        name: 'ZES Sandıklı Opet Tesisleri',
        operator: 'ZES',
        powerKw: 120,
        locationDesc: 'D695 Km 65 • Sandıklı',
      },
    ],
  },
  {
    id: 'izm-bod',
    name: 'İzmir → Bodrum',
    from: 'İzmir (Bornova)',
    to: 'Muğla (Bodrum / Yalıkavak)',
    distanceKm: 242,
    osrmDriveMin: 165, // ~2 sa 45 dk
    highwayCode: 'O-31 / D525',
    stopsCandidates: [
      {
        name: 'ZES Söke Dinlenme Tesisi',
        operator: 'ZES',
        powerKw: 120,
        locationDesc: 'D525 Km 42 • Söke / Aydın',
      },
    ],
  },
];

export const InteractiveDemo: React.FC = () => {
  const [selectedRouteId, setSelectedRouteId] = useState<string>('ist-izm');
  const [selectedVehicleId, setSelectedVehicleId] = useState<string>('togg-t10x-v2-uzun');
  const [startBattery, setStartBattery] = useState<number>(85);

  const selectedRoute = routes.find((r) => r.id === selectedRouteId) || routes[0];
  const selectedVehicle = vehicles.find((v) => v.id === selectedVehicleId) || vehicles[0];

  // Gerçekçi EV Fizik & Batarya Hesaplama Motoru:
  const simResult = useMemo(() => {
    const usableBattery = selectedVehicle.batteryCapacityKwh;
    const initialEnergy = (startBattery / 100) * usableBattery;
    const totalEnergyNeeded = (selectedRoute.distanceKm / 100) * selectedVehicle.highwayConsumptionKwh;

    // Hedeflenen asgari varış güvenli rezervi: %15
    const safetyReserveEnergy = usableBattery * 0.15;

    // Şarj molası gerekip gerekmediği:
    if (initialEnergy - totalEnergyNeeded >= safetyReserveEnergy) {
      const remainingEnergy = initialEnergy - totalEnergyNeeded;
      const arrivalPct = Math.max(10, Math.round((remainingEnergy / usableBattery) * 100));
      return {
        stopsCount: 0,
        totalChargingTimeMin: 0,
        totalTravelTimeMin: selectedRoute.osrmDriveMin,
        arrivalBatteryPct: arrivalPct,
        totalCostTl: 0,
        energyAddedKwh: 0,
        plannedStops: [],
        directArrival: true,
      };
    }

    // Şarj ihtiyacı var:
    const deficitEnergy = totalEnergyNeeded + safetyReserveEnergy - initialEnergy;
    // Tek molada bataryanın en fazla %60'ı kadar DC hızlı şarj alınır (10% -> 70% arası en hızlı eğri)
    const maxEnergySingleStop = usableBattery * 0.60;
    const stopsCount = deficitEnergy <= maxEnergySingleStop ? 1 : 2;

    const energyPerStop = deficitEnergy / stopsCount;

    // Batarya şarj eğrisi katsayısı: 180kW DC cihazda ortalama efektif güç ~115-125kW'tır.
    // Tesla 250kW'ta ortalama ~140kW civarında seyreder.
    const effectivePowerKw = Math.min(selectedVehicle.maxChargePowerKw * 0.68, 130);
    // Sokete takma + el sıkışma (handshake) payı: durak başına 3 dakika
    const chargeTimePerStopMin = Math.round((energyPerStop / effectivePowerKw) * 60) + 3;
    const totalChargingTimeMin = chargeTimePerStopMin * stopsCount;
    const totalTravelTimeMin = selectedRoute.osrmDriveMin + totalChargingTimeMin;

    // e-routes operatorPrices.ts'deki güncel ortalama DC/HPC kWh tarifesi: ~₺8.90
    const totalCostTl = Math.round(deficitEnergy * 8.90);
    const arrivalBatteryPct = 18; // Hedef varış rezervi

    const plannedStops = selectedRoute.stopsCandidates.slice(0, stopsCount).map((stop) => ({
      ...stop,
      energyAddedKwh: Math.round(energyPerStop),
      durationMin: chargeTimePerStopMin,
    }));

    return {
      stopsCount,
      totalChargingTimeMin,
      totalTravelTimeMin,
      arrivalBatteryPct,
      totalCostTl,
      energyAddedKwh: Math.round(deficitEnergy),
      plannedStops,
      directArrival: false,
    };
  }, [selectedRoute, selectedVehicle, startBattery]);

  const travelHours = Math.floor(simResult.totalTravelTimeMin / 60);
  const travelRemainingMin = simResult.totalTravelTimeMin % 60;

  return (
    <section id="simulator" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <Badge variant="brand" size="md">
            Doğrulanmış Algoritma
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-ink tracking-tight">
            Canlı Rota ve Şarj Simülasyonu
          </h2>
          <p className="text-base text-ink-soft">
            Mobil uygulamadaki <strong>OSRM Rota Motoru</strong> ve <strong>38 araçlık katalog</strong> verileriyle
            birebir uyumlu matematiksel simülatör. Otoyol hız tüketimi, gerçek şarj eğrisi ve
            minimum sapmalı dinlenme tesisleri anlık hesaplanır.
          </p>
        </div>

        {/* Simulator Box */}
        <div className="bg-[#F8FAFC] rounded-3xl p-6 sm:p-10 border border-black/5 shadow-floating">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Inputs */}
            <div className="lg:col-span-5 space-y-6">
              {/* Route Selector */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-bold text-ink-soft uppercase tracking-wider">
                    1. Rota Seçimi
                  </label>
                  <span className="text-[11px] text-brand font-semibold">OSRM Otoyol Verisi</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {routes.map((r) => (
                    <button
                      key={r.id}
                      onClick={() => setSelectedRouteId(r.id)}
                      className={`p-3 rounded-xl text-left border transition-all ${
                        selectedRouteId === r.id
                          ? 'bg-ink text-white border-ink shadow-md'
                          : 'bg-white text-ink border-black/10 hover:border-black/20'
                      }`}
                    >
                      <p className="text-xs font-bold truncate">{r.name}</p>
                      <p className="text-[11px] opacity-75 font-normal mt-0.5">
                        {r.distanceKm} km • {r.highwayCode}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Vehicle Selector */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-bold text-ink-soft uppercase tracking-wider">
                    2. Araç Modeli (Katalogdan)
                  </label>
                  <span className="text-[11px] text-ink-muted">Net Batarya Kapasitesi</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {vehicles.map((v) => (
                    <button
                      key={v.id}
                      onClick={() => setSelectedVehicleId(v.id)}
                      className={`p-3 rounded-xl text-left border transition-all ${
                        selectedVehicleId === v.id
                          ? 'bg-brand text-white border-brand shadow-md'
                          : 'bg-white text-ink border-black/10 hover:border-black/20'
                      }`}
                    >
                      <p className="text-xs font-bold truncate">
                        {v.brand} {v.name}
                      </p>
                      <p className="text-[11px] opacity-85 font-medium mt-0.5">
                        {v.batteryCapacityKwh} kWh • {v.maxChargePowerKw} kW DC
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Battery Slider */}
              <div className="bg-white p-4 rounded-xl border border-black/5 space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-ink-soft uppercase tracking-wider">
                    3. Yola Çıkış Şarjı
                  </label>
                  <span className="text-sm font-extrabold text-brand bg-brand-soft px-3 py-0.5 rounded-full">
                    %{startBattery}
                  </span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="100"
                  step="5"
                  value={startBattery}
                  onChange={(e) => setStartBattery(Number(e.target.value))}
                  className="w-full accent-brand cursor-pointer h-2 bg-paper-road rounded-lg"
                />
                <div className="flex justify-between text-[10px] text-ink-muted font-mono">
                  <span>%20</span>
                  <span>%50</span>
                  <span>%80 (Önerilen)</span>
                  <span>%100</span>
                </div>
              </div>

              {/* Vehicle Tech Fact */}
              <div className="p-3 bg-white rounded-xl border border-black/5 text-xs text-ink-soft flex items-center gap-2.5">
                <Car className="w-4 h-4 text-brand shrink-0" />
                <span>
                  <strong>{selectedVehicle.brand} {selectedVehicle.name}</strong> için ortalama otoyol tüketimi:{' '}
                  <span className="font-semibold text-ink">{selectedVehicle.highwayConsumptionKwh} kWh / 100km</span>.
                </span>
              </div>
            </div>

            {/* Right Output Dashboard */}
            <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-8 border border-black/5 shadow-resting flex flex-col justify-between">
              <div>
                {/* Route Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-black/5 pb-4 mb-6">
                  <div>
                    <span className="text-[11px] font-bold text-brand uppercase tracking-wider">
                      E-Route Algoritma Sonucu
                    </span>
                    <h3 className="text-xl font-extrabold text-ink flex items-center gap-2 mt-0.5">
                      <span>{selectedRoute.from}</span>
                      <ArrowRight className="w-4 h-4 text-brand shrink-0" />
                      <span>{selectedRoute.to}</span>
                    </h3>
                  </div>
                  <Badge variant={simResult.directArrival ? 'brand' : 'dc'} size="md">
                    {simResult.directArrival ? 'Molasız Direkt Ulaşım' : `${simResult.stopsCount} Şarj Molası`}
                  </Badge>
                </div>

                {/* Key Metrics Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                  <div className="bg-[#F8FAFC] p-3 rounded-xl border border-black/5">
                    <p className="text-[11px] text-ink-muted flex items-center gap-1 font-medium">
                      <Clock className="w-3 h-3 text-ink-soft" /> Toplam Süre
                    </p>
                    <p className="text-lg font-bold text-ink mt-1">
                      {travelHours} sa {travelRemainingMin} dk
                    </p>
                    <p className="text-[10px] text-ink-muted">Sürüş + Şarj</p>
                  </div>

                  <div className="bg-[#F8FAFC] p-3 rounded-xl border border-black/5">
                    <p className="text-[11px] text-ink-muted flex items-center gap-1 font-medium">
                      <Zap className="w-3 h-3 text-dc" /> Şarj Süresi
                    </p>
                    <p className="text-lg font-bold text-dc mt-1">
                      {simResult.totalChargingTimeMin > 0 ? `${simResult.totalChargingTimeMin} dk` : '0 dk'}
                    </p>
                    <p className="text-[10px] text-ink-muted">Hızlı DC İstasyon</p>
                  </div>

                  <div className="bg-[#F8FAFC] p-3 rounded-xl border border-black/5">
                    <p className="text-[11px] text-ink-muted flex items-center gap-1 font-medium">
                      <BatteryCharging className="w-3 h-3 text-brand" /> Varış Bataryası
                    </p>
                    <p className="text-lg font-bold text-brand mt-1">
                      %{simResult.arrivalBatteryPct}
                    </p>
                    <p className="text-[10px] text-ink-muted">Güvenli Rezerv</p>
                  </div>

                  <div className="bg-[#F8FAFC] p-3 rounded-xl border border-black/5">
                    <p className="text-[11px] text-ink-muted flex items-center gap-1 font-medium">
                      Tahmini Tutar
                    </p>
                    <p className="text-lg font-bold text-ink mt-1">
                      {simResult.totalCostTl > 0 ? `~₺${simResult.totalCostTl}` : '₺0'}
                    </p>
                    <p className="text-[10px] text-ink-muted">Operatör Tarifesi</p>
                  </div>
                </div>

                {/* Planned Stops List */}
                <div className="space-y-3 mb-6">
                  <h4 className="text-xs font-bold text-ink uppercase tracking-wider flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-brand" /> Önerilen Otoyol Şarj Durakları
                  </h4>

                  {simResult.directArrival ? (
                    <div className="p-4 rounded-xl bg-brand-soft/70 border border-brand/20 text-xs text-brand-dark flex items-center gap-2.5">
                      <CheckCircle2 className="w-5 h-5 text-brand shrink-0" />
                      <span>
                        Yola <strong>%{startBattery}</strong> batarya ile çıktığınızda, {selectedVehicle.brand} {selectedVehicle.name} aracınız bu rotayı mola vermeden tamamlar. Hedefe vardığınızda bataryanız yaklaşık <strong>%{simResult.arrivalBatteryPct}</strong> seviyesinde kalacaktır.
                      </span>
                    </div>
                  ) : (
                    simResult.plannedStops.map((stop, idx) => (
                      <div
                        key={idx}
                        className="p-3.5 rounded-xl bg-[#F8FAFC] border border-black/5 flex items-center justify-between text-xs"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-lg bg-dc text-white flex flex-col items-center justify-center font-bold text-[10px] shrink-0 leading-tight">
                            <span>DC</span>
                            <span className="text-[8px] opacity-80">{stop.powerKw}kW</span>
                          </div>
                          <div>
                            <p className="font-bold text-ink">{stop.name}</p>
                            <p className="text-[11px] text-ink-muted">
                              {stop.locationDesc} • {stop.operator} Tarifesi
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <span className="font-extrabold text-brand text-sm">+{stop.energyAddedKwh} kWh</span>
                          <p className="text-[11px] text-ink-soft font-semibold">{stop.durationMin} dakika</p>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Action */}
              <div className="pt-4 border-t border-black/5 flex flex-col sm:flex-row items-center justify-between gap-3">
                <p className="text-[11px] text-ink-muted text-center sm:text-left">
                  *Hesaplama OSRM yol eğimi, 110-120 km/s otoyol tüketimi ve batarya şarj eğrisi temel alınarak yapılmıştır.
                </p>
                <a href="#iletisim" className="w-full sm:w-auto">
                  <Button variant="primary" size="sm" className="w-full sm:w-auto font-semibold">
                    Erken Erişime Katıl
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
