import React from 'react';
import { usePetContext } from '../../context/PetContext';
import { FileText, Pill, Stethoscope, FlaskConical, ChevronRight } from 'lucide-react';

export const RecentHealthFeed = () => {
  const { medicalRecords, setActiveTab, activePet } = usePetContext();

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'Vet Visit':
        return <Stethoscope className="w-4 h-4 text-forest-700" />;
      case 'Prescription':
        return <Pill className="w-4 h-4 text-honey-700" />;
      case 'Lab Results':
        return <FlaskConical className="w-4 h-4 text-sky-700" />;
      default:
        return <FileText className="w-4 h-4 text-sand-700" />;
    }
  };

  return (
    <div className="bg-white rounded-3xl border border-sand-200 p-6 shadow-warm-xs">
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-sand-100">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-2xl bg-forest-50 text-forest-700 flex items-center justify-center">
            <FileText className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-sand-900">Recent Medical Encounters</h3>
            <p className="text-[11px] text-sand-400">Clinical notes & diagnostic records</p>
          </div>
        </div>

        <button
          onClick={() => setActiveTab('passport')}
          className="flex items-center gap-1 text-xs font-bold text-forest-700 hover:text-forest-800 hover:bg-forest-50 px-3 py-1.5 rounded-xl transition-colors cursor-pointer"
        >
          <span>Full History</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {medicalRecords.length === 0 ? (
        <div className="text-center py-8 px-4 rounded-2xl bg-sand-50/80 border border-dashed border-sand-200">
          <p className="text-xs font-semibold text-sand-700">No medical records on file for {activePet?.name}</p>
          <p className="text-[11px] text-sand-400 mt-1">Add checkup findings, vaccination or prescription logs</p>
        </div>
      ) : (
        <div className="space-y-3">
          {medicalRecords.slice(0, 3).map((rec) => (
            <div
              key={rec.id}
              onClick={() => setActiveTab('passport')}
              className="p-4 rounded-2xl border border-sand-200/80 bg-sand-50/40 hover:bg-sand-50 transition-all cursor-pointer"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-start gap-3 min-w-0">
                  <div className="p-2 rounded-xl bg-white border border-sand-200 shadow-2xs mt-0.5 shrink-0">
                    {getCategoryIcon(rec.category)}
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-xs font-bold text-sand-900 leading-snug truncate">{rec.title}</h4>
                    <p className="text-[11px] text-sand-600 mt-0.5 line-clamp-1">{rec.diagnosis}</p>
                    <p className="text-[10px] text-sand-400 mt-1">
                      {rec.doctor} • {rec.date}
                    </p>
                  </div>
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-sand-100 text-sand-700 border border-sand-200 shrink-0">
                  {rec.category}
                </span>
              </div>

              {rec.prescriptions && rec.prescriptions.length > 0 && (
                <div className="mt-2.5 pt-2 border-t border-sand-200/60 flex items-center gap-1.5 text-[11px] text-sand-600 font-medium">
                  <Pill className="w-3 h-3 text-honey-600 shrink-0" />
                  <span className="truncate">
                    Rx: {rec.prescriptions.map((p) => p.name).join(', ')}
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
