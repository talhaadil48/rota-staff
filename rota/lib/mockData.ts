// Mock API data - Replace these with real API calls
export interface ShiftEntry {
  id: string;
  staffName: string;
  startTime: string;
  endTime: string;
}

export interface RotaDay {
  day: string;
  date: string;
  shifts: ShiftEntry[];
}

export interface LeaveRequest {
  id: string;
  staffName: string;
  startDate: string;
  endDate: string;
  type: 'sick' | 'vacation' | 'personal';
  status: 'pending' | 'approved' | 'rejected';
  approvedDate?: string;
}

// Mock rota data
export const mockMorningRota: RotaDay[] = [
  {
    day: 'Mon',
    date: '2024-01-01',
    shifts: [
      { id: '1', staffName: 'Raheel', startTime: '05:00', endTime: '13:00' },
      { id: '2', staffName: 'Rafay', startTime: '05:30', endTime: '13:30' },
      { id: '3', staffName: 'Sameer', startTime: '07:00', endTime: '15:00' },
      { id: '4', staffName: 'Mulana', startTime: '07:00', endTime: '15:00' },
    ],
  },
  {
    day: 'Tue',
    date: '2024-01-02',
    shifts: [
      { id: '5', staffName: 'Raheel', startTime: '05:00', endTime: '13:00' },
      { id: '6', staffName: 'Rafay', startTime: '05:30', endTime: '13:30' },
      { id: '7', staffName: 'Sameer', startTime: '07:00', endTime: '15:00' },
      { id: '8', staffName: 'Malika', startTime: '06:00', endTime: '14:00' },
    ],
  },
  {
    day: 'Wed',
    date: '2024-01-03',
    shifts: [
      { id: '9', staffName: 'Raheel', startTime: '05:00', endTime: '13:00' },
      { id: '10', staffName: 'Rafay', startTime: '05:30', endTime: '13:30' },
      { id: '11', staffName: 'Sameer', startTime: '07:00', endTime: '15:00' },
      { id: '12', staffName: 'Mulana', startTime: '07:00', endTime: '15:00' },
    ],
  },
  {
    day: 'Thu',
    date: '2024-01-04',
    shifts: [
      { id: '13', staffName: 'Raheel', startTime: '05:00', endTime: '13:00' },
      { id: '14', staffName: 'Rafay', startTime: '05:30', endTime: '13:30' },
      { id: '15', staffName: 'Sameer', startTime: '07:00', endTime: '15:00' },
      { id: '16', staffName: 'Mulana', startTime: '07:00', endTime: '15:00' },
    ],
  },
  {
    day: 'Fri',
    date: '2024-01-05',
    shifts: [
      { id: '17', staffName: 'Raheel', startTime: '06:00', endTime: '14:00' },
      { id: '18', staffName: 'Rafay', startTime: '07:00', endTime: '15:00' },
      { id: '19', staffName: 'Sameer', startTime: '07:00', endTime: '15:00' },
      { id: '20', staffName: 'Mulana', startTime: '07:00', endTime: '15:00' },
    ],
  },
  {
    day: 'Sat',
    date: '2024-01-06',
    shifts: [
      { id: '21', staffName: 'Rafay', startTime: '07:00', endTime: '15:00' },
      { id: '22', staffName: 'Malika', startTime: '06:00', endTime: '14:00' },
    ],
  },
  {
    day: 'Sun',
    date: '2024-01-07',
    shifts: [
      { id: '23', staffName: 'Rafay', startTime: '07:00', endTime: '15:00' },
      { id: '24', staffName: 'Gerad', startTime: '03:00', endTime: '11:00' },
    ],
  },
];

export const mockEveningRota: RotaDay[] = [
  {
    day: 'Mon',
    date: '2024-01-01',
    shifts: [
      { id: '25', staffName: 'Haroon', startTime: '15:00', endTime: '23:00' },
      { id: '26', staffName: 'Shahan', startTime: '17:00', endTime: '01:00' },
      { id: '27', staffName: 'Rameez', startTime: '14:00', endTime: '22:00' },
    ],
  },
  {
    day: 'Tue',
    date: '2024-01-02',
    shifts: [
      { id: '28', staffName: 'Haroon', startTime: '15:00', endTime: '23:00' },
      { id: '29', staffName: 'Zee', startTime: '17:00', endTime: '01:00' },
      { id: '30', staffName: 'Rameez', startTime: '14:00', endTime: '22:00' },
    ],
  },
  {
    day: 'Wed',
    date: '2024-01-03',
    shifts: [
      { id: '31', staffName: 'Haroon', startTime: '15:00', endTime: '23:00' },
      { id: '32', staffName: 'Zee', startTime: '17:00', endTime: '01:00' },
      { id: '33', staffName: 'Rameez', startTime: '14:00', endTime: '22:00' },
    ],
  },
  {
    day: 'Thu',
    date: '2024-01-04',
    shifts: [
      { id: '34', staffName: 'Haroon', startTime: '15:30', endTime: '23:30' },
      { id: '35', staffName: 'Zee', startTime: '17:00', endTime: '01:00' },
      { id: '36', staffName: 'Rameez', startTime: '14:00', endTime: '22:00' },
    ],
  },
  {
    day: 'Fri',
    date: '2024-01-05',
    shifts: [
      { id: '37', staffName: 'Haroon', startTime: '15:30', endTime: '23:30' },
      { id: '38', staffName: 'Haseeb', startTime: '17:00', endTime: '01:00' },
      { id: '39', staffName: 'DAIM', startTime: '14:00', endTime: '22:00' },
    ],
  },
  {
    day: 'Sat',
    date: '2024-01-06',
    shifts: [
      { id: '40', staffName: 'Haroon', startTime: '16:00', endTime: '00:00' },
      { id: '41', staffName: 'Haseeb', startTime: '17:00', endTime: '01:00' },
    ],
  },
  {
    day: 'Sun',
    date: '2024-01-07',
    shifts: [
      { id: '42', staffName: 'Haroon', startTime: '14:00', endTime: '22:00' },
      { id: '43', staffName: 'Haseeb', startTime: '17:00', endTime: '01:00' },
    ],
  },
];

// Mock leave data
export const mockLeaves: LeaveRequest[] = [
  {
    id: 'leave-1',
    staffName: 'Sameer',
    startDate: '2024-01-10',
    endDate: '2024-01-12',
    type: 'vacation',
    status: 'approved',
    approvedDate: '2024-01-05',
  },
  {
    id: 'leave-2',
    staffName: 'Rafay',
    startDate: '2024-01-15',
    endDate: '2024-01-16',
    type: 'sick',
    status: 'pending',
  },
  {
    id: 'leave-3',
    staffName: 'Mulana',
    startDate: '2024-01-20',
    endDate: '2024-01-22',
    type: 'personal',
    status: 'approved',
    approvedDate: '2024-01-18',
  },
  {
    id: 'leave-4',
    staffName: 'Haroon',
    startDate: '2024-01-25',
    endDate: '2024-01-27',
    type: 'vacation',
    status: 'rejected',
  },
];

// Simulated API calls - Replace these functions with real API endpoints
export async function fetchMorningRota(): Promise<RotaDay[]> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 300));
  return mockMorningRota;
}

export async function fetchEveningRota(): Promise<RotaDay[]> {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return mockEveningRota;
}

export async function fetchLeaves(): Promise<LeaveRequest[]> {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return mockLeaves;
}

export async function updateShiftEntry(
  dayIndex: number,
  shiftIndex: number,
  updatedShift: ShiftEntry
): Promise<ShiftEntry> {
  await new Promise((resolve) => setTimeout(resolve, 500));
  return updatedShift;
}

export async function addLeave(leave: Omit<LeaveRequest, 'id'>): Promise<LeaveRequest> {
  await new Promise((resolve) => setTimeout(resolve, 500));
  return {
    ...leave,
    id: `leave-${Date.now()}`,
  };
}
