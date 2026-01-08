import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { BottomNav } from "@/components/layout/BottomNav";
import { AttendanceCard } from "@/components/attendance/AttendanceCard";
import { Button } from "@/components/ui/button";
import { Calendar, TrendingUp, Award } from "lucide-react";
import { mockGyms } from "@/data/mockGyms";

const Attendance = () => {
  const [selectedGym, setSelectedGym] = useState(mockGyms[0]);
  
  // Mock attendance data
  const attendanceStats = {
    thisMonth: 18,
    streak: 5,
    total: 142,
  };

  const recentAttendance = [
    { date: "오늘", time: "07:32", gym: "파워짐 피트니스" },
    { date: "어제", time: "18:45", gym: "파워짐 피트니스" },
    { date: "1월 6일", time: "07:15", gym: "파워짐 피트니스" },
    { date: "1월 5일", time: "19:20", gym: "파워짐 피트니스" },
  ];

  return (
    <div className="min-h-screen bg-background pb-20">
      <Header title="출석 체크" showLocation={false} />
      
      <main className="pt-20 px-4 space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-3 gap-3 animate-fade-in">
          <div className="gym-card p-4 text-center">
            <Calendar className="w-6 h-6 mx-auto mb-2 text-primary" />
            <p className="text-2xl font-bold">{attendanceStats.thisMonth}</p>
            <p className="text-xs text-muted-foreground">이번 달</p>
          </div>
          <div className="gym-card p-4 text-center">
            <TrendingUp className="w-6 h-6 mx-auto mb-2 text-accent" />
            <p className="text-2xl font-bold">{attendanceStats.streak}</p>
            <p className="text-xs text-muted-foreground">연속 출석</p>
          </div>
          <div className="gym-card p-4 text-center">
            <Award className="w-6 h-6 mx-auto mb-2 text-yellow-500" />
            <p className="text-2xl font-bold">{attendanceStats.total}</p>
            <p className="text-xs text-muted-foreground">누적 출석</p>
          </div>
        </div>

        {/* Gym Selector */}
        <div className="animate-slide-up" style={{ animationDelay: "0.1s" }}>
          <p className="text-sm font-medium mb-3">출석할 체육관 선택</p>
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {mockGyms.slice(0, 3).map((gym) => (
              <button
                key={gym.id}
                onClick={() => setSelectedGym(gym)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl whitespace-nowrap transition-all duration-200 ${
                  selectedGym.id === gym.id
                    ? "bg-primary text-primary-foreground shadow-gym"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                }`}
              >
                <img 
                  src={gym.image} 
                  alt={gym.name}
                  className="w-10 h-10 rounded-lg object-cover"
                />
                <div className="text-left">
                  <p className="font-medium text-sm">{gym.name}</p>
                  <p className={`text-xs ${selectedGym.id === gym.id ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
                    {gym.distance}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Attendance Card */}
        <div className="animate-slide-up" style={{ animationDelay: "0.2s" }}>
          <AttendanceCard 
            gymName={selectedGym.name}
            onCheckIn={(method, data) => {
              console.log("Check-in:", method, data);
            }}
          />
        </div>

        {/* Recent Attendance */}
        <div className="animate-slide-up" style={{ animationDelay: "0.3s" }}>
          <div className="gym-card p-4">
            <h3 className="font-semibold mb-4">최근 출석 기록</h3>
            <div className="space-y-3">
              {recentAttendance.map((record, index) => (
                <div 
                  key={index} 
                  className="flex items-center justify-between py-2 border-b border-border last:border-0"
                >
                  <div>
                    <p className="font-medium text-sm">{record.date}</p>
                    <p className="text-xs text-muted-foreground">{record.gym}</p>
                  </div>
                  <span className="text-sm text-muted-foreground">{record.time}</span>
                </div>
              ))}
            </div>
            <Button variant="ghost" className="w-full mt-4 text-sm">
              전체 기록 보기
            </Button>
          </div>
        </div>
      </main>

      <BottomNav />
    </div>
  );
};

export default Attendance;
