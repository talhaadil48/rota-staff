'use client';

import { useState } from 'react';
import type { LeaveRequest } from '@/lib/mockData';
import { Calendar, CheckCircle, AlertCircle, Clock, Trash2 } from 'lucide-react';

interface LeaveManagementProps {
  leaves: LeaveRequest[];
  onAddLeave?: (leave: Omit<LeaveRequest, 'id'>) => void;
  onDeleteLeave?: (id: string) => void;
  onApproveLeave?: (id: string) => void;
}

const LEAVE_TYPES = [
  { value: 'sick', label: 'Sick Leave', color: 'bg-red-100 text-red-800' },
  { value: 'vacation', label: 'Vacation', color: 'bg-green-100 text-green-800' },
  { value: 'personal', label: 'Personal', color: 'bg-yellow-100 text-yellow-800' },
];

const STATUS_CONFIG = {
  pending: { icon: Clock, label: 'Pending', color: 'text-warning' },
  approved: { icon: CheckCircle, label: 'Approved', color: 'text-success' },
  rejected: { icon: AlertCircle, label: 'Rejected', color: 'text-error' },
};

export function LeaveManagement({ leaves, onAddLeave, onDeleteLeave, onApproveLeave }: LeaveManagementProps) {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    staffName: '',
    startDate: '',
    endDate: '',
    type: 'vacation' as const,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.staffName && formData.startDate && formData.endDate) {
      onAddLeave?.({
        ...formData,
        status: 'pending',
      });
      setFormData({
        staffName: '',
        startDate: '',
        endDate: '',
        type: 'vacation',
      });
      setShowForm(false);
    }
  };

  const getLeaveTypeLabel = (type: string) => {
    return LEAVE_TYPES.find((t) => t.value === type)?.label || type;
  };

  const getLeaveTypeColor = (type: string) => {
    return LEAVE_TYPES.find((t) => t.value === type)?.color || '';
  };

  const getDaysCount = (startDate: string, endDate: string) => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    return Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-foreground">Leave Management</h2>
          <p className="text-sm text-secondary mt-1">Track and manage employee leave requests</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition"
        >
          {showForm ? 'Cancel' : '+ New Leave Request'}
        </button>
      </div>

      {showForm && (
        <div className="p-6 bg-card rounded-lg border border-border">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Staff Name</label>
                <input
                  type="text"
                  value={formData.staffName}
                  onChange={(e) => setFormData({ ...formData, staffName: e.target.value })}
                  placeholder="Enter staff name"
                  className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Leave Type</label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value as any })}
                  className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  {LEAVE_TYPES.map((type) => (
                    <option key={type.value} value={type.value}>
                      {type.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Start Date</label>
                <input
                  type="date"
                  value={formData.startDate}
                  onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                  className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">End Date</label>
                <input
                  type="date"
                  value={formData.endDate}
                  onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                  className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>
            </div>
            <button
              type="submit"
              className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition"
            >
              Submit Leave Request
            </button>
          </form>
        </div>
      )}

      <div className="space-y-3">
        {leaves.length === 0 ? (
          <div className="p-8 text-center bg-card rounded-lg border border-border">
            <Calendar className="w-12 h-12 mx-auto text-secondary mb-2 opacity-50" />
            <p className="text-secondary">No leave requests yet</p>
          </div>
        ) : (
          leaves.map((leave) => {
            const StatusIcon = STATUS_CONFIG[leave.status].icon;
            const daysCount = getDaysCount(leave.startDate, leave.endDate);

            return (
              <div
                key={leave.id}
                className="p-4 bg-card rounded-lg border border-border hover:shadow-md transition"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-semibold text-foreground">{leave.staffName}</h3>
                      <span className={`text-xs font-semibold px-2 py-1 rounded ${getLeaveTypeColor(leave.type)}`}>
                        {getLeaveTypeLabel(leave.type)}
                      </span>
                      <div className={`flex items-center gap-1 text-xs font-semibold ${STATUS_CONFIG[leave.status].color}`}>
                        <StatusIcon className="w-4 h-4" />
                        {STATUS_CONFIG[leave.status].label}
                      </div>
                    </div>
                    <div className="text-sm text-foreground">
                      <p>
                        <strong>Dates:</strong> {leave.startDate} to {leave.endDate} ({daysCount} days)
                      </p>
                      {leave.approvedDate && (
                        <p>
                          <strong>Approved:</strong> {leave.approvedDate}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    {leave.status === 'pending' && (
                      <button
                        onClick={() => onApproveLeave?.(leave.id)}
                        className="px-3 py-1 bg-success text-foreground text-sm rounded font-medium hover:bg-success/90 transition"
                      >
                        Approve
                      </button>
                    )}
                    <button
                      onClick={() => onDeleteLeave?.(leave.id)}
                      className="px-3 py-1 bg-error text-white text-sm rounded font-medium hover:bg-error/90 transition"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
