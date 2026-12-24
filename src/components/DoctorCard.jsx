import Link from 'next/link';
import { Award, Calendar, MapPin } from 'lucide-react';

export default function DoctorCard({ doctor }) {
  const days = Array.isArray(doctor.availability)
    ? doctor.availability.slice(0, 3).join(', ')
    : doctor.availability || 'Mon, Wed, Fri';

  return (
    <div className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-lg hover:border-blue-200 hover:-translate-y-0.5 transition duration-200 flex flex-col">
      <div className="aspect-[4/3] bg-slate-100 overflow-hidden">
        <img
          src={doctor.image || '/images/doctor-sample.png'}
          alt={doctor.name}
          loading="lazy"
          className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition duration-300"
          onError={(e) => {
            e.currentTarget.src = '/images/doctor-sample.png';
          }}
        />
      </div>
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
            Available
          </span>
          <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200">
            {doctor.experience} exp
          </span>
        </div>

        <h3 className="text-lg font-bold text-slate-900">{doctor.name}</h3>
        <p className="text-sm text-slate-600 mb-3">{doctor.education} • {doctor.speciality}</p>

        <div className="border-t border-dashed border-slate-200 pt-3 mt-auto space-y-1.5 text-xs text-slate-500">
          <div className="flex items-center gap-1.5">
            <Award className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span>Reg No: {doctor.registration}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span className="truncate">{doctor.work}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span className="truncate">{days}</span>
          </div>
        </div>

        <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-100">
          <div>
            <span className="text-[11px] text-slate-400 block">Consultation Fee</span>
            <span className="text-base font-extrabold text-slate-900">৳{doctor.fee}</span>
          </div>
          <Link
            href={`/doctors/${doctor._id}`}
            className="px-4 py-2 rounded-full border border-blue-600 text-blue-600 text-sm font-semibold hover:bg-blue-600 hover:text-white transition"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}
