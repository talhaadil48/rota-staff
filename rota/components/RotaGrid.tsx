'use client';

import { useState } from 'react';
import type { RotaDay, ShiftEntry } from '@/lib/mockData';
import { ChevronDown, X } from 'lucide-react';

interface RotaGridProps {
  data: RotaDay[];
  title: string;
  onUpdateShift?: (dayIndex: number, shiftIndex: number, shift: ShiftEntry) => void;
}

const TIME_SLOTS = [
  '00:00', '01:00', '02:00', '03:00', '04:00', '05:00', '06:00', '07:00', '08:00', '09:00',
  '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00',
  '20:00', '21:00', '22:00', '23:00'
];

export function RotaGrid({ data, title, onUpdateShift }: RotaGridProps) {
  const [editingCell, setEditingCell] = useState<{
    dayIndex: number;
    shiftIndex: number;
  } | null>(null);
  const [tempStaffName, setTempStaffName] = useState('');
  const [tempStartTime, setTempStartTime] = useState('');
  const [tempEndTime, setTempEndTime] = useState('');

  const handleEditCell = (dayIndex: number, shiftIndex: number, shift: ShiftEntry) => {
    setEditingCell({ dayIndex, shiftIndex });
    setTempStaffName(shift.staffName);
    setTempStartTime(shift.startTime);
    setTempEndTime(shift.endTime);
  };

  const handleSaveCell = (dayIndex: number, shiftIndex: number) => {
    if (tempStaffName.trim() && tempStartTime && tempEndTime) {
      onUpdateShift?.(dayIndex, shiftIndex, {
        id: data[dayIndex].shifts[shiftIndex].id,
        staffName: tempStaffName,
        startTime: tempStartTime,
        endTime: tempEndTime,
      });
      setEditingCell(null);
    }
  };

  const handleCancel = () => {
    setEditingCell(null);
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-foreground">{title}</h2>
      
      <div className="overflow-x-auto rounded-lg border border-border bg-card">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b border-border bg-slate-50">
              <th className="px-4 py-3 text-left text-sm font-semibold text-foreground">Day</th>
              {data.map((day) => (
                <th
                  key={day.date}
                  className="border-l border-border px-4 py-3 text-center text-sm font-semibold text-foreground min-w-[140px]"
                >
                  <div className="font-semibold">{day.day}</div>
                  <div className="text-xs text-secondary">{day.date}</div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: Math.max(...data.map((d) => d.shifts.length)) }).map(
              (_, shiftIndex) => (
                <tr key={shiftIndex} className="border-b border-border hover:bg-slate-50">
                  <td className="border-r border-border px-4 py-3 text-sm font-medium text-secondary bg-slate-50">
                    Staff {shiftIndex + 1}
                  </td>
                  {data.map((day, dayIndex) => {
                    const shift = day.shifts[shiftIndex];
                    const isEditing =
                      editingCell?.dayIndex === dayIndex && editingCell?.shiftIndex === shiftIndex;

                    return (
                      <td
                        key={`${day.date}-${shiftIndex}`}
                        className="border-l border-border px-3 py-2 text-center text-sm"
                      >
                        {isEditing ? (
                          <div className="space-y-2 bg-blue-50 p-3 rounded border border-blue-200">
                            <input
                              type="text"
                              value={tempStaffName}
                              onChange={(e) => setTempStaffName(e.target.value)}
                              placeholder="Staff name"
                              className="w-full px-2 py-1 text-sm border border-border rounded focus:outline-none focus:ring-2 focus:ring-primary"
                            />
                            <div className="flex gap-2 items-center text-sm">
                              <select
                                value={tempStartTime}
                                onChange={(e) => setTempStartTime(e.target.value)}
                                className="flex-1 px-2 py-1 border border-border rounded focus:outline-none focus:ring-2 focus:ring-primary"
                              >
                                <option value="">Start</option>
                                {TIME_SLOTS.map((time) => (
                                  <option key={time} value={time}>
                                    {time}
                                  </option>
                                ))}
                              </select>
                              <span className="text-secondary">-</span>
                              <select
                                value={tempEndTime}
                                onChange={(e) => setTempEndTime(e.target.value)}
                                className="flex-1 px-2 py-1 border border-border rounded focus:outline-none focus:ring-2 focus:ring-primary"
                              >
                                <option value="">End</option>
                                {TIME_SLOTS.map((time) => (
                                  <option key={time} value={time}>
                                    {time}
                                  </option>
                                ))}
                              </select>
                            </div>
                            <div className="flex gap-2">
                              <button
                                onClick={() => handleSaveCell(dayIndex, shiftIndex)}
                                className="flex-1 px-2 py-1 bg-primary text-primary-foreground text-xs font-medium rounded hover:bg-primary/90"
                              >
                                Save
                              </button>
                              <button
                                onClick={handleCancel}
                                className="flex-1 px-2 py-1 bg-slate-200 text-foreground text-xs font-medium rounded hover:bg-slate-300"
                              >
                                Cancel
                              </button>
                            </div>
                          </div>
                        ) : shift ? (
                          <button
                            onClick={() => handleEditCell(dayIndex, shiftIndex, shift)}
                            className="w-full p-2 rounded border border-blue-200 bg-blue-50 hover:bg-blue-100 transition text-left cursor-pointer"
                          >
                            <div className="font-semibold text-sm text-blue-900">{shift.staffName}</div>
                            <div className="text-xs text-blue-700 font-medium">
                              {shift.startTime} - {shift.endTime}
                            </div>
                          </button>
                        ) : (
                          <button
                            onClick={() => {
                              handleEditCell(dayIndex, shiftIndex, {
                                id: `new-${dayIndex}-${shiftIndex}`,
                                staffName: '',
                                startTime: '',
                                endTime: '',
                              });
                            }}
                            className="w-full h-12 rounded border border-dashed border-slate-300 hover:bg-slate-50 text-slate-400 hover:text-slate-600 transition flex items-center justify-center text-xs font-medium"
                          >
                            + Add
                          </button>
                        )}
                      </td>
                    );
                  })}
                </tr>
              )
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
