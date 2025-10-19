import React from 'react';
import { Card } from './ui/Card';
import profileImage from '../assets/images/Screenshot 2025-10-19 at 15.30.27.jpg';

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

interface AvatarOverviewCardProps {
  tickets: Ticket[];
  currentMonth: Date;
  monthSettings: MonthSettings;
}

export function AvatarOverviewCard({
  tickets,
  currentMonth,
  monthSettings
}: AvatarOverviewCardProps) {
  // Helper functions for calculations (same as MonthStatsCard)
  const getWorkdayCount = (month: number, year: number, daysOff: number[] = []) => {
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    let workdays = 0;
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      const dayOfWeek = date.getDay();
      if (dayOfWeek !== 0 && dayOfWeek !== 6 && !daysOff.includes(day)) {
        workdays++;
      }
    }
    return workdays;
  };

  // Calculate statistics
  const month = currentMonth.getMonth();
  const year = currentMonth.getFullYear();
  const totalWorkdays = getWorkdayCount(month, year, monthSettings.daysOff);
  const ticketsThisMonth = tickets.filter(ticket => {
    const ticketDate = new Date(ticket.date);
    return ticketDate.getMonth() === month && ticketDate.getFullYear() === year;
  }).length;
  
  const monthlyGoal = monthSettings.dailyGoal * totalWorkdays;
  const progressPercentage = Math.min(100, Math.round(ticketsThisMonth / monthlyGoal * 100));
  const isOnTrack = ticketsThisMonth >= monthlyGoal * (new Date().getDate() / new Date(year, month + 1, 0).getDate());

  return (
    <div className="relative overflow-hidden rounded-3xl shadow-md">
      {/* Background with custom profile image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${profileImage})`
        }}
      />
      
      {/* Bottom blur overlay for text readability */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-white/35 backdrop-blur-md" />
      
      {/* Content */}
      <div className="relative z-10 p-6 h-full flex flex-col justify-end min-h-[300px]">
        {/* Two column layout for bottom stats */}
        <div className="flex items-center gap-4">
          {/* Left column: Name and progress bar (3/4 width) */}
          <div className="flex-1">
            {/* Name */}
            <h3 className="text-white text-xl font-bold mb-2">Lucas Vidal</h3>
            
            {/* Progress bar */}
            <div className="w-full bg-white/20 rounded-full h-2">
              <div 
                className={`h-2 rounded-full ${isOnTrack ? 'bg-emerald-400' : 'bg-gray-400'}`} 
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
          </div>
          
          {/* Right column: Tickets count (1/4 width, centered) */}
          <div className="flex items-center justify-center">
            <div className="bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 border border-white/30">
              <span className="text-white text-lg font-bold">
                {ticketsThisMonth} tickets
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
