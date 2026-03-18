import { useEffect, useState } from "react";
import AdminHomeLayout from "../../Layouts/AdminHomeLayout";
import { GetUserCount, GetUserDetails } from "../../Redux/Slices/AdminSlice";
import { useDispatch, useSelector } from "react-redux";
import { Search, Users, BookOpen, DollarSign, GraduationCap, Award, TrendingUp, UserCheck } from "lucide-react";
import { Link } from "react-router-dom";

function AdminDash() {
  const { userData } = useSelector((state) => state.users);

  const dispatch = useDispatch();
  const [email, setEmail] = useState("");

  const stats = [
    {
      label: "Total Students",
      value: userData?.studentCount,
      valueClass: "text-blue-400",
      icon: Users,
      bgColor: "from-blue-600/20 to-blue-800/20",
      borderColor: "border-blue-500/30"
    },
    {
      label: "Total Teachers",
      value: userData?.teacherCount,
      valueClass: "text-green-400",
      icon: GraduationCap,
      bgColor: "from-green-600/20 to-green-800/20",
      borderColor: "border-green-500/30"
    },
    {
      label: "Total Admins",
      value: userData?.adminCount,
      valueClass: "text-purple-400",
      icon: UserCheck,
      bgColor: "from-purple-600/20 to-purple-800/20",
      borderColor: "border-purple-500/30"
    },
    {
      label: "Total Courses",
      value: userData?.courseCount,
      valueClass: "text-orange-400",
      icon: BookOpen,
      bgColor: "from-orange-600/20 to-orange-800/20",
      borderColor: "border-orange-500/30"
    },
    {
      label: "Courses Bought",
      value: userData?.ordersLength,
      valueClass: "text-emerald-400",
      icon: TrendingUp,
      bgColor: "from-emerald-600/20 to-emerald-800/20",
      borderColor: "border-emerald-500/30"
    },
    {
      label: "Paid Courses",
      value: userData?.PaidCourseCount,
      valueClass: "text-pink-400",
      icon: DollarSign,
      bgColor: "from-pink-600/20 to-pink-800/20",
      borderColor: "border-pink-500/30"
    },
    {
      label: "Free Courses",
      value: userData?.FreeCourseCount,
      valueClass: "text-cyan-400",
      icon: Award,
      bgColor: "from-cyan-600/20 to-cyan-800/20",
      borderColor: "border-cyan-500/30"
    },
  ];

  const safeValue = (value) => (value === 0 ? 0 : value || "—");

  useEffect(() => {
    dispatch(GetUserCount());
  }, [dispatch]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) {
      alert("Please enter an email");
      return;
    }
    dispatch(GetUserDetails(email));
  };

  return (
    <AdminHomeLayout>
      <div className="min-h-screen bg-slate-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          {/* Header */}
          <div className="text-center mb-8 sm:mb-12">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black tracking-tight text-white">
              Admin Dashboard
            </h1>
            <p className="mt-2 sm:mt-4 text-base sm:text-lg text-slate-400 max-w-2xl mx-auto px-4">
              Complete overview of your learning platform with real-time analytics and management tools.
            </p>
          </div>

          {/* Quick Actions */}
          <div className="mb-6 sm:mb-8 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <Link
              to="/home/admin/user-search"
              className="inline-flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 bg-slate-800 hover:bg-slate-700 text-white font-semibold rounded-lg sm:rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 border border-slate-700 text-sm sm:text-base"
            >
              <Search className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="hidden sm:inline">User Search</span>
            </Link>
          </div>

          {/* Stats Section */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="rounded-lg sm:rounded-xl border border-slate-800 bg-slate-900 p-3 sm:p-4 shadow-lg sm:shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-1"
                >
                  <div className="flex items-center justify-between mb-2">
                    <Icon className={`w-4 h-4 sm:w-5 sm:h-5 ${stat.valueClass}`} />
                    <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-green-400 rounded-full animate-pulse"></div>
                  </div>
                  <p className="text-xs sm:text-sm font-medium text-slate-400 mb-1">
                    {stat.label}
                  </p>
                  <p className={`text-base sm:text-lg md:text-xl font-black ${stat.valueClass}`}>
                    {safeValue(stat.value)}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Welcome Section */}
          <div className="mt-12 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-800 border border-slate-700 rounded-full">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-sm text-slate-400">System Status: Online</span>
            </div>
          </div>
        </div>
      </div>
    </AdminHomeLayout>
  );
}

export default AdminDash;
