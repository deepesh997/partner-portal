import { useState, useRef, useEffect } from 'react';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight } from 'lucide-react';

interface DatePickerProps {
  value: string; // Format: YYYY-MM-DD
  onChange: (date: string) => void;
  isDarkMode: boolean;
  label?: string;
  placeholder?: string;
  required?: boolean;
  minDate?: string;
  maxDate?: string;
}

export function DatePicker({ 
  value, 
  onChange, 
  isDarkMode, 
  label,
  placeholder = 'Select date',
  required = false,
  minDate,
  maxDate
}: DatePickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [viewDate, setViewDate] = useState(value ? new Date(value) : new Date());
  const containerRef = useRef<HTMLDivElement>(null);

  // Close calendar when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const formatDisplayDate = (dateString: string) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    return { daysInMonth, startingDayOfWeek, year, month };
  };

  const handlePrevMonth = () => {
    setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() - 1));
  };

  const handleNextMonth = () => {
    setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() + 1));
  };

  const handleDateSelect = (day: number) => {
    const selectedDate = new Date(viewDate.getFullYear(), viewDate.getMonth(), day);
    const dateString = selectedDate.toISOString().split('T')[0];
    
    // Check if date is within allowed range
    if (minDate && dateString < minDate) return;
    if (maxDate && dateString > maxDate) return;
    
    onChange(dateString);
    setIsOpen(false);
  };

  const isDateDisabled = (day: number) => {
    const dateString = new Date(viewDate.getFullYear(), viewDate.getMonth(), day)
      .toISOString().split('T')[0];
    
    if (minDate && dateString < minDate) return true;
    if (maxDate && dateString > maxDate) return true;
    return false;
  };

  const isSelectedDate = (day: number) => {
    if (!value) return false;
    const selectedDate = new Date(value);
    return (
      selectedDate.getDate() === day &&
      selectedDate.getMonth() === viewDate.getMonth() &&
      selectedDate.getFullYear() === viewDate.getFullYear()
    );
  };

  const isToday = (day: number) => {
    const today = new Date();
    return (
      today.getDate() === day &&
      today.getMonth() === viewDate.getMonth() &&
      today.getFullYear() === viewDate.getFullYear()
    );
  };

  const { daysInMonth, startingDayOfWeek, year, month } = getDaysInMonth(viewDate);
  const monthName = viewDate.toLocaleDateString('en-US', { month: 'long' });
  
  const days = [];
  // Add empty cells for days before the first day of month
  for (let i = 0; i < startingDayOfWeek; i++) {
    days.push(<div key={`empty-${i}`} className="h-8" />);
  }
  // Add cells for each day of the month
  for (let day = 1; day <= daysInMonth; day++) {
    days.push(
      <button
        key={day}
        type="button"
        onClick={() => handleDateSelect(day)}
        disabled={isDateDisabled(day)}
        className={`h-8 rounded-lg text-sm transition-all ${
          isSelectedDate(day)
            ? isDarkMode
              ? 'bg-white text-black font-medium'
              : 'bg-black text-white font-medium'
            : isToday(day)
            ? isDarkMode
              ? 'bg-neutral-700 text-white font-medium'
              : 'bg-slate-200 text-slate-900 font-medium'
            : isDateDisabled(day)
            ? isDarkMode
              ? 'text-neutral-600 cursor-not-allowed'
              : 'text-slate-300 cursor-not-allowed'
            : isDarkMode
            ? 'text-neutral-300 hover:bg-neutral-700'
            : 'text-slate-700 hover:bg-slate-100'
        }`}
      >
        {day}
      </button>
    );
  }

  return (
    <div ref={containerRef} className="relative">
      {label && (
        <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
          {label} {required && '*'}
        </label>
      )}
      
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full px-4 py-2.5 rounded-lg border text-sm text-left flex items-center justify-between transition-all ${
          isDarkMode
            ? 'bg-neutral-900 border-neutral-700 text-white hover:border-neutral-600'
            : 'bg-white border-slate-200 text-slate-900 hover:border-slate-300'
        } focus:outline-none focus:ring-2 ${
          isDarkMode ? 'focus:ring-neutral-600' : 'focus:ring-slate-300'
        }`}
      >
        <span className={value ? '' : isDarkMode ? 'text-neutral-500' : 'text-slate-400'}>
          {value ? formatDisplayDate(value) : placeholder}
        </span>
        <CalendarIcon className={`w-4 h-4 ${isDarkMode ? 'text-neutral-400' : 'text-slate-500'}`} strokeWidth={1.5} />
      </button>

      {isOpen && (
        <div className={`absolute top-full left-0 mt-2 p-4 rounded-xl border shadow-xl z-50 ${
          isDarkMode 
            ? 'bg-neutral-800 border-neutral-700' 
            : 'bg-white border-slate-200'
        }`}>
          {/* Month/Year Header */}
          <div className="flex items-center justify-between mb-4">
            <button
              type="button"
              onClick={handlePrevMonth}
              className={`p-1.5 rounded-lg transition-colors ${
                isDarkMode
                  ? 'hover:bg-neutral-700 text-neutral-300'
                  : 'hover:bg-slate-100 text-slate-700'
              }`}
            >
              <ChevronLeft className="w-4 h-4" strokeWidth={1.5} />
            </button>
            
            <div className={`font-medium text-sm ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              {monthName} {year}
            </div>
            
            <button
              type="button"
              onClick={handleNextMonth}
              className={`p-1.5 rounded-lg transition-colors ${
                isDarkMode
                  ? 'hover:bg-neutral-700 text-neutral-300'
                  : 'hover:bg-slate-100 text-slate-700'
              }`}
            >
              <ChevronRight className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </div>

          {/* Day Labels */}
          <div className="grid grid-cols-7 gap-1 mb-2">
            {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((day) => (
              <div
                key={day}
                className={`h-8 flex items-center justify-center text-xs font-medium ${
                  isDarkMode ? 'text-neutral-500' : 'text-slate-500'
                }`}
              >
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-1">
            {days}
          </div>

          {/* Today Button */}
          <div className="mt-3 pt-3 border-t ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}">
            <button
              type="button"
              onClick={() => {
                const today = new Date().toISOString().split('T')[0];
                onChange(today);
                setIsOpen(false);
              }}
              className={`w-full px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                isDarkMode
                  ? 'bg-neutral-700 text-neutral-300 hover:bg-neutral-600'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              Today
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
