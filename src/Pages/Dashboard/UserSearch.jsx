import { useState } from "react";
import AdminHomeLayout from "../../Layouts/AdminHomeLayout";
import { GetUserDetails } from "../../Redux/Slices/AdminSlice";
import { useDispatch, useSelector } from "react-redux";
import { Search, Loader2 } from "lucide-react";
import SearchedUser from "./SearchedUser";

function UserSearch() {
  const { loading } = useSelector((state) => state.users);
  const dispatch = useDispatch();
  const [email, setEmail] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    if (!email.trim()) {
      return;
    }
    dispatch(GetUserDetails(email));
  };

  return (
    <AdminHomeLayout>
      <div className="min-h-screen bg-slate-950 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          {/* Header */}
          <div className="text-center mb-8 sm:mb-12">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black tracking-tight text-white">
              User Search
            </h1>
            <p className="mt-2 sm:mt-4 text-base sm:text-lg text-slate-400 max-w-2xl mx-auto px-4">
              Search for any user by their email address to view detailed information and purchase history.
            </p>
          </div>

          {/* Search Section */}
          <div className="max-w-2xl mx-auto mb-8 sm:mb-12">
            <form onSubmit={handleSearch}>
              <div className="flex items-center gap-2 sm:gap-3 bg-slate-900 border border-slate-800 rounded-xl p-3 sm:p-4">
                <div className="flex-1 flex items-center gap-2 sm:gap-3">
                  <Search className="w-4 h-4 sm:w-5 sm:h-5 text-slate-400 ml-1 sm:ml-3" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter user email address..."
                    className="flex-1 bg-transparent text-white placeholder:text-slate-500 outline-none py-2 sm:py-3 text-sm sm:text-base"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="px-3 sm:px-6 py-2 sm:py-3 bg-slate-800 hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold rounded-lg sm:rounded-xl transition-all duration-300 flex items-center gap-1 sm:gap-2 text-sm sm:text-base"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-3 h-3 sm:w-4 sm:h-4 animate-spin" />
                      <span className="hidden sm:inline">Searching...</span>
                    </>
                  ) : (
                    <>
                      <Search className="w-3 h-3 sm:w-4 sm:h-4" />
                      <span className="hidden sm:inline">Search</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>

          {/* User Details - Original Style */}
          <SearchedUser />
        </div>
      </div>
    </AdminHomeLayout>
  );
}

export default UserSearch;
