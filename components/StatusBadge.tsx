
import React from 'react';
import { PSStatus } from '../types';

interface StatusBadgeProps {
  status: PSStatus;
}

const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const getStyles = () => {
    switch (status) {
      case PSStatus.DRAFT:
        return 'bg-slate-100 text-slate-600 border-slate-200';
      case PSStatus.SUBMITTED:
        return 'bg-blue-50 text-blue-600 border-blue-200';
      case PSStatus.UNDER_REVIEW:
        return 'bg-amber-50 text-amber-600 border-amber-200';
      case PSStatus.APPROVED:
        return 'bg-emerald-50 text-emerald-600 border-emerald-200';
      case PSStatus.REVISION_NEEDED:
        return 'bg-rose-50 text-rose-600 border-rose-200';
      default:
        return 'bg-slate-50 text-slate-500 border-slate-200';
    }
  };

  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${getStyles()}`}>
      {status}
    </span>
  );
};

export default StatusBadge;
