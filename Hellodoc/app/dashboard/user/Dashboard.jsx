import TopCards from '@/components/TopCards';
import Appointments from '@/components/Dashboard/Appointments';
import Predictions from '@/components/Dashboard/Predictions';
import HealthAnalytics from '@/components/Dashboard/HealthAnalytics';
import HealthTips from '@/components/Dashboard/HealthTips';
import HealthMetrics from '@/components/Dashboard/HealthMetrics';
import Reminders from '@/components/Dashboard/Reminders';

export default function MainDashboard({ setActiveTab }) {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <TopCards />

      <div className="grid grid-cols-12 gap-8">
        {/* Left Column */}
        <div className="col-span-12 lg:col-span-8 space-y-8">
          <div className="bg-white rounded-3xl p-1 shadow-sm border border-gray-100">
            <Appointments setActiveTab={setActiveTab} />
          </div>
          <div className="bg-gradient-to-br from-purple-50 to-white rounded-3xl p-1 shadow-sm border border-purple-100">
            <Predictions />
          </div>
          <HealthAnalytics />
        </div>

        {/* Right Column */}
        <div className="col-span-12 lg:col-span-4 space-y-6">
          <HealthTips />
          <HealthMetrics />
          <Reminders />
        </div>
      </div>
    </div>
  )
}
