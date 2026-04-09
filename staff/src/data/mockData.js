export const emergencies = [
  {
    id: 'REQ-9102',
    type: 'Health',
    status: 'urgent',
    timestamp: '2 mins ago',
    location: {
      building: 'Main Hospital Center',
      floor: 'Floor 3',
      zone: 'Cardiology Wait Area',
      coordinates: { x: 30, y: 70 } // Percentage for map placement
    },
    requesterName: 'Unknown (Anonymous Request)',
    description: 'Patient collapsed, unresponsiveness reported.',
    recommendedInventoryId: 'INV-001',
    aiRecommendation: 'Medical emergency indicates possible cardiac arrest. Retrieve the Automated External Defibrillator (AED) and primary First Aid Kit from Warehouse B, Drawer 4 immediately.'
  },
  {
    id: 'REQ-9103',
    type: 'Fire',
    status: 'critical',
    timestamp: 'Just now',
    location: {
      building: 'Main Hospital Center',
      floor: 'Floor 3',
      zone: 'Cafeteria Kitchen',
      coordinates: { x: 75, y: 25 }
    },
    requesterName: 'Chef John Doe',
    description: 'Grease fire reported in central kitchen.',
    recommendedInventoryId: 'INV-002',
    aiRecommendation: 'Class K Fire detected. Do NOT use water. Retrieve the Wet Chemical Extinguisher located at Pillar 18-A near the cafeteria entrance.'
  },
  {
    id: 'REQ-9101',
    type: 'Security',
    status: 'warning',
    timestamp: '15 mins ago',
    location: {
      building: 'Main Hospital Center',
      floor: 'Floor 3',
      zone: 'Lobby B',
      coordinates: { x: 80, y: 80 }
    },
    requesterName: 'Jane Smith',
    description: 'Suspicious individual refusing to leave restricted area.',
    recommendedInventoryId: null,
    aiRecommendation: 'Security breach requested. Approach with caution and use de-escalation techniques. Call for backup if necessary.'
  }
];

export const inventoryItems = [
  {
    id: 'INV-001',
    name: 'AED & First Aid Kit',
    type: 'Medical',
    exactLocation: 'Warehouse B, Drawer 4',
    coordinates: { x: 15, y: 85 } // Percentage
  },
  {
    id: 'INV-002',
    name: 'Wet Chemical Extinguisher',
    type: 'Fire Safety',
    exactLocation: 'Pillar 18-A',
    coordinates: { x: 60, y: 30 }
  },
  {
    id: 'INV-003',
    name: 'Standard Fire Extinguisher',
    type: 'Fire Safety',
    exactLocation: 'Hallway C Corner',
    coordinates: { x: 45, y: 50 }
  }
];

// Initial Staff location
export const staffLocation = {
  name: 'Duty Station 1',
  coordinates: { x: 50, y: 90 }
};
