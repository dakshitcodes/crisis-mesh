export const systemMetrics = {
  activeEmergencies: 3,
  resolvedToday: 42,
  staffOnDuty: 8,
  inventoryAlerts: 1
};

export const globalRequests = [
  {
    id: 'REQ-9103',
    type: 'Fire',
    status: 'ACTIVE',
    location: 'Cafeteria Kitchen, Fl 3',
    assignedStaff: 'Duty Station 1',
    timeElapsed: '02:15'
  },
  {
    id: 'REQ-9102',
    type: 'Health',
    status: 'ACTIVE',
    location: 'Cardiology Wait Area, Fl 3',
    assignedStaff: 'Paramedic Unit A',
    timeElapsed: '04:30'
  },
  {
    id: 'REQ-9101',
    type: 'Security',
    status: 'ACTIVE',
    location: 'Lobby B, Fl 1',
    assignedStaff: 'Security Guard 4',
    timeElapsed: '16:05'
  },
  {
    id: 'REQ-9099',
    type: 'Health',
    status: 'RESOLVED',
    location: 'Entrance Wing',
    assignedStaff: 'Paramedic Unit B',
    timeElapsed: 'Resolved 1h ago'
  },
  {
    id: 'REQ-9098',
    type: 'Security',
    status: 'RESOLVED',
    location: 'Parking Garage C',
    assignedStaff: 'Security Guard 2',
    timeElapsed: 'Resolved 3h ago'
  }
];

export const inventoryGlobal = [
  { id: 'INV-A1', item: 'AED & First Aid', location: 'Warehouse B', stock: 12, maxStock: 15, status: 'OK' },
  { id: 'INV-A2', item: 'Wet Chem Extinguisher', location: 'Kitchen Pillar 18-A', stock: 1, maxStock: 1, status: 'OK' },
  { id: 'INV-A3', item: 'Standard Extinguisher', location: 'Hallway C', stock: 4, maxStock: 5, status: 'OK' },
  { id: 'INV-A4', item: 'Epinephrine Auto-injectors', location: 'Warehouse A', stock: 2, maxStock: 20, status: 'LOW' },
  { id: 'INV-A5', item: 'Blankets (Thermal)', location: 'Warehouse B', stock: 45, maxStock: 50, status: 'OK' }
];

export const cameras = [
  { id: 'CAM-01', location: 'Lobby Main Entrance', status: 'ONLINE', isAlert: false },
  { id: 'CAM-02', location: 'Cafeteria Wing', status: 'ONLINE', isAlert: true },
  { id: 'CAM-03', location: 'Warehouse B Corridor', status: 'ONLINE', isAlert: false },
  { id: 'CAM-04', location: 'Cardiology Fl 3', status: 'ONLINE', isAlert: true }
];

export const mapEntities = {
  staff: [
    { id: 'S1', name: 'Duty 1', type: 'security', pos: { x: 50, y: 90 }, dest: { x: 75, y: 25 } }, // Responding to fire
    { id: 'S2', name: 'Medic A', type: 'medical', pos: { x: 20, y: 60 }, dest: { x: 30, y: 70 } }, // Responding to health
    { id: 'S3', name: 'Guard 4', type: 'security', pos: { x: 80, y: 80 }, dest: null }            // At security issue
  ],
  emergencies: [
    { id: 'E1', type: 'fire', pos: { x: 75, y: 25 } },
    { id: 'E2', type: 'health', pos: { x: 30, y: 70 } },
    { id: 'E3', type: 'security', pos: { x: 80, y: 80 } }
  ]
};
