'use client';

import { useState, useEffect } from 'react';
import { RotaGrid } from '@/components/RotaGrid';
import { LeaveManagement } from '@/components/LeaveManagement';
import type { RotaDay, LeaveRequest, ShiftEntry } from '@/lib/mockData';
import {
  fetchMorningRota,
  fetchEveningRota,
  fetchLeaves,
  updateShiftEntry,
  addLeave,
} from '@/lib/mockData';
import { Calendar, Briefcase, AlertCircle } from 'lucide-react';

export default function Page() {
  const [morningRota, setMorningRota] = useState<RotaDay[]>([]);
  const [eveningRota, setEveningRota] = useState<RotaDay[]>([]);
  const [leaves, setLeaves] = useState<LeaveRequest[]>([]);
  const [activeTab, setActiveTab] = useState<'morning' | 'evening'>('morning');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      try {
        const [morning, evening, leavesData] = await Promise.all([
          fetchMorningRota(),
          fetchEveningRota(),
          fetchLeaves(),
        ]);
        setMorningRota(morning);
        setEveningRota(evening);
        setLeaves(leavesData);
      } catch (error) {
        console.error('Error loading data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, []);

  const handleUpdateShift = async (dayIndex: number, shiftIndex: number, shift: ShiftEntry) => {
    const targetRota = activeTab === 'morning' ? morningRota : eveningRota;
    const updatedRota = [...targetRota];
    updatedRota[dayIndex] = {
      ...updatedRota[dayIndex],
      shifts: [
        ...updatedRota[dayIndex].shifts.slice(0, shiftIndex),
        shift,
        ...updatedRota[dayIndex].shifts.slice(shiftIndex + 1),
      ],
    };

    if (activeTab === 'morning') {
      setMorningRota(updatedRota);
    } else {
      setEveningRota(updatedRota);
    }

    try {
      await updateShiftEntry(dayIndex, shiftIndex, shift);
    } catch (error) {
      console.error('Error updating shift:', error);
    }
  };

  const handleAddLeave = async (leave: Omit<LeaveRequest, 'id'>) => {
    try {
      const newLeave = await addLeave(leave);
      setLeaves([...leaves, newLeave]);
    } catch (error) {
      console.error('Error adding leave:', error);
    }
  };

  const handleApproveLeave = (id: string) => {
    setLeaves(
      leaves.map((leave) =>
        leave.id === id
          ? {
              ...leave,
              status: 'approved',
              approvedDate: new Date().toISOString().split('T')[0],
            }
          : leave
      )
    );
  };

  const handleDeleteLeave = (id: string) => {
    setLeaves(leaves.filter((leave) => leave.id !== id));
  };

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border bg-card sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Briefcase className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">Staff Rota Management</h1>
              <p className="text-secondary text-sm mt-1">Manage shifts and employee leave requests</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
        {/* Info Banner */}
        <div className="flex items-start gap-3 p-4 rounded-lg bg-blue-50 border border-blue-200">
          <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-sm font-medium text-blue-900">Mock Data Integration</p>
            <p className="text-xs text-blue-700 mt-1">
              This system uses mock API data. To integrate with your backend, replace the API functions in{' '}
              <code className="bg-white px-1 rounded font-mono text-xs">lib/mockData.ts</code> with real API
              endpoints.
            </p>
          </div>
        </div>

        {/* Shift Tabs */}
        <div>
          <div className="flex gap-2 border-b border-border mb-6">
            <button
              onClick={() => setActiveTab('morning')}
              className={`px-6 py-3 font-medium border-b-2 transition ${
                activeTab === 'morning'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-foreground hover:text-foreground'
              }`}
            >
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-blue-400"></div>
                Morning Shift (5AM - 3PM)
              </div>
            </button>
            <button
              onClick={() => setActiveTab('evening')}
              className={`px-6 py-3 font-medium border-b-2 transition ${
                activeTab === 'evening'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-foreground hover:text-foreground'
              }`}
            >
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-pink-400"></div>
                Evening Shift (3PM - 11PM)
              </div>
            </button>
          </div>

          {/* Rota Grid */}
          <div className="bg-card rounded-lg p-6 border border-border">
            {isLoading ? (
              <div className="flex items-center justify-center py-12">
                <div className="animate-pulse text-secondary">Loading rota data...</div>
              </div>
            ) : (
              <RotaGrid
                data={activeTab === 'morning' ? morningRota : eveningRota}
                title={activeTab === 'morning' ? 'Morning Shift Schedule' : 'Evening Shift Schedule'}
                onUpdateShift={handleUpdateShift}
              />
            )}
          </div>
        </div>

        {/* Leave Management Section */}
        <div className="bg-card rounded-lg p-6 border border-border">
          <LeaveManagement
            leaves={leaves}
            onAddLeave={handleAddLeave}
            onApproveLeave={handleApproveLeave}
            onDeleteLeave={handleDeleteLeave}
          />
        </div>
      </div>
    </main>
  );
}
