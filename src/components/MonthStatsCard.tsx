
import { Card } from './ui/Card';
import { TrendingUpIcon, TrendingDownIcon, TargetIcon } from 'lucide-react';

interface Ticket {
  id: string;
  title: string;
  type: 'Forum' | 'Chat';
  date: Date;
}

interface MonthSettings {
  dailyGoal: number;
  extraTaskHours: number;
  daysOff: number[];
}

interface MonthStatsCardProps {
  tickets: Ticket[];
  currentMonth: Date;
  monthSettings: MonthSettings;
}

export function MonthStatsCard({
  tickets,
  currentMonth,
  monthSettings
}: MonthStatsCardProps) {
  const formatMonthTitle = (date: Date) => {
    const monthName = date.toLocaleDateString('en-US', { month: 'long' });
    return `${monthName} Stats`;
  };

  // Helper functions for calculations
  const getWorkdayCount = (month: number, year: number, daysOff: number[] = []) => {
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    let workdays = 0;
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      const dayOfWeek = date.getDay();
      // Count weekdays (Monday-Friday) that are not in daysOff
      if (dayOfWeek !== 0 && dayOfWeek !== 6 && !daysOff.includes(day)) {
        workdays++;
      }
    }
    return workdays;
  };
  const getWorkedDaysSoFar = (month: number, year: number, daysOff: number[] = []) => {
    const today = new Date();
    const isCurrentMonth = today.getMonth() === month && today.getFullYear() === year;
    if (!isCurrentMonth) {
      return 0; // For past or future months
    }
    const currentDay = today.getDate();
    let workedDays = 0;
    for (let day = 1; day <= currentDay; day++) {
      const date = new Date(year, month, day);
      const dayOfWeek = date.getDay();
      if (dayOfWeek !== 0 && dayOfWeek !== 6 && !daysOff.includes(day)) {
        workedDays++;
      }
    }
    return workedDays;
  };
  // Calculate statistics
  const month = currentMonth.getMonth();
  const year = currentMonth.getFullYear();
  const totalWorkdays = getWorkdayCount(month, year, monthSettings.daysOff);
  const workedDaysSoFar = getWorkedDaysSoFar(month, year, monthSettings.daysOff);
  const ticketsThisMonth = tickets.filter(ticket => {
    const ticketDate = new Date(ticket.date);
    return ticketDate.getMonth() === month && ticketDate.getFullYear() === year;
  }).length;
  
  // Calculate tickets for today specifically
  const today = new Date();
  const ticketsToday = tickets.filter(ticket => {
    const ticketDate = new Date(ticket.date);
    return ticketDate.toDateString() === today.toDateString();
  }).length;
  
  const dailyAverage = workedDaysSoFar > 0 ? (ticketsThisMonth / workedDaysSoFar).toFixed(1) : 0;
  const monthlyGoal = monthSettings.dailyGoal * totalWorkdays;
  const remainingTickets = Math.max(0, monthlyGoal - ticketsThisMonth);
  // Performance indicator  
  const isOnTrack = parseFloat(dailyAverage.toString()) >= monthSettings.dailyGoal;
  // Days off count for the month
  const daysOffCount = monthSettings.daysOff.length;
  // Progress percentage
  const progressPercentage = Math.min(100, Math.round(ticketsThisMonth / monthlyGoal * 100));
  const stats = [{
    label: 'Tickets today',
    value: ticketsToday
  }, {
    label: 'Daily average',
    value: dailyAverage,
    icon: isOnTrack ? <TrendingUpIcon size={16} className="text-emerald-400" /> : <TrendingDownIcon size={16} className="text-red-500" />
  }, {
    label: 'Daily goal',
    value: monthSettings.dailyGoal,
    icon: <TargetIcon size={16} className="text-gray-500" />
  }, {
    label: 'Remaining',
    value: remainingTickets
  }, {
    label: 'Days off',
    value: daysOffCount
  }, {
    label: 'Hours of extra tasks',
    value: `${monthSettings.extraTaskHours}h`
  }];
  return <Card title={formatMonthTitle(currentMonth)}>
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-gray-500">Progress</span>
          <span className="text-sm font-bold text-gray-700">
            {progressPercentage}%
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2.5">
          <div className={`h-2.5 rounded-full ${isOnTrack ? 'bg-emerald-400' : 'bg-gray-400'}`} style={{
          width: `${progressPercentage}%`
        }}></div>
        </div>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {stats.map((stat, index) => <div key={index} className="relative overflow-hidden rounded-xl bg-white border border-gray-100 p-4 flex flex-col items-center justify-center text-center">
            <div className="text-2xl font-bold text-gray-800 flex items-center">
              {stat.icon && <span className="mr-1">{stat.icon}</span>}
              {stat.value}
            </div>
            <div className="text-sm mt-1 text-gray-500">
              {stat.label}
            </div>
          </div>)}
      </div>
    </Card>;
}