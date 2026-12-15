import { asset } from './asset.js'

export const ecoPhoto = id => asset(`/assets/ecoflow/${id}.webp`)

// [photo id, name, specification] as printed in EcoFlow's 2026 product presentation.
export const ecoflow = [
  {
    id: 'power-stations', label: 'Power stations',
    intro: 'Portable power for phones, lights, TVs and fridges, up to larger units for home backup.',
    items: [
      ['river-2', 'RIVER 2', '256 Wh, 300 W'],
      ['river-3', 'RIVER 3', '245 Wh, 300 W'],
      ['river-3-plus', 'RIVER 3 Plus', '285 Wh, 600 W'],
      ['river-3-max', 'RIVER 3 Max', '572 Wh, 600 W'],
      ['delta-3-plus', 'DELTA 3 Plus', '1,024 Wh, 1,800 W'],
      ['delta-3-max-plus', 'DELTA 3 Max Plus', '2 kWh, 3,000 W'],
      ['delta-3-ultra-plus', 'DELTA 3 Ultra Plus', '3,072 Wh, 3,600 W'],
      ['delta-pro', 'DELTA Pro', '3.6 to 25 kWh, 3,600 W'],
      ['delta-pro-3', 'DELTA Pro 3', '4 to 48 kWh, 4 to 12 kW'],
      ['trail-200dc', 'TRAIL 200DC', '192 Wh, 220 W'],
      ['trail-300dc', 'TRAIL 300DC', '288 Wh, 300 W'],
      ['trail-plus-300dc', 'TRAIL Plus 300DC', '288 Wh, 300 W'],
    ],
  },
  {
    id: 'solar-backup', label: 'Solar and backup',
    intro: 'Solar kits and whole-home backup that can grow as your needs do.',
    items: [
      ['delta-pro-3-solar', 'DELTA Pro 3 Solar Generator', '400 W solar, 4 to 48 kWh, 4 to 12 kW'],
      ['delta-pro-ultra-x-solar', 'DELTA Pro Ultra X Solar Generator', '400 W solar, 12 to 180 kWh, 12 to 36 kW'],
      ['delta-pro-ultra-x', 'DELTA Pro Ultra X', 'Modular whole-home backup'],
      ['delta-pro-ultra-x-kit', 'DELTA Pro Ultra X Home Kit', 'Inverter, 2 batteries, home panel and 4 solar panels'],
      ['smart-generator-4000', 'Smart Generator 4000', 'Dual fuel'],
    ],
  },
  {
    id: 'power-banks', label: 'Power banks',
    intro: 'Pocket-sized power for phones, tablets and laptops.',
    items: [
      ['rapid-mag', 'RAPID Mag', '5,000 or 10,000 mAh, 15 W wireless'],
      ['rapid-25000', 'RAPID Power Bank', '25,000 mAh, 170 W'],
      ['rapid-pro-20000', 'RAPID Pro 20,000', '20,000 mAh'],
      ['rapid-pro-27650', 'RAPID Pro 27,650', '27,650 mAh'],
      ['rapid-pro-x', 'RAPID Pro X', '27,650 mAh'],
    ],
  },
  {
    id: 'cooling', label: 'Cooling',
    intro: 'A portable air conditioner and a portable fridge freezer.',
    items: [
      ['wave-3', 'WAVE 3', 'Portable cooling and heating'],
      ['glacier-classic', 'GLACIER Classic', 'Fridge and freezer, up to 43 hours off-grid'],
    ],
  },
  {
    id: 'home-energy', label: 'Home energy',
    intro: 'Fixed systems for solar storage, EV charging, heating and energy control.',
    note: 'These fixed systems are made for particular countries, mainly in Europe and the United States. Ask us first and we will check what can be supplied and safely installed in Sierra Leone.',
    items: [
      ['ocean-pro', 'OCEAN Pro', 'All-in-one solar storage'],
      ['powerocean-single-phase', 'PowerOcean Single-Phase', 'Solar storage'],
      ['powerocean-three-phase', 'PowerOcean Three-Phase', 'Solar storage'],
      ['powerocean-plus', 'PowerOcean Plus', 'Solar storage'],
      ['powerocean-dc-fit', 'PowerOcean DC Fit', 'Solar storage'],
      ['stream-ultra', 'STREAM Ultra', 'Plug-in home solar'],
      ['stream-microinverter', 'STREAM Microinverter', 'Plug-in home solar'],
      ['powerpulse', 'PowerPulse', 'EV charger'],
      ['powerpulse-9-6', 'PowerPulse 9.6 kW', 'EV charger'],
      ['ocean-ev-charger', 'OCEAN EV Charger', '11.5 kW EV charger'],
      ['smart-electrical-panel-40', 'Smart Electrical Panel 40', 'Home power control'],
      ['smart-home-panel-3', 'Smart Home Panel 3', '32 circuits, max 200 A'],
      ['smart-gateway', 'Smart Gateway', '6 circuits, max 200 A'],
      ['meter-backup-switch', 'Meter Backup Switch', 'Home backup switch'],
      ['powerinsight', 'PowerInsight', 'Home energy monitor'],
      ['powerinsight-2', 'PowerInsight 2', '11-inch touchscreen monitor'],
      ['powerheat', 'PowerHeat', 'Heat pump'],
      ['powerglow', 'PowerGlow', 'Smart heating element'],
    ],
  },
]
