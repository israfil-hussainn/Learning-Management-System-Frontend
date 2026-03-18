import { useState } from "react";
import { useSelector } from "react-redux";
import { MdAccountCircle } from "react-icons/md";
import { X, ZoomIn } from "lucide-react";

function SearchedUser() {
    const { searchedUser } = useSelector((state) => state.users);
    const [isImageModalOpen, setIsImageModalOpen] = useState(false);
    
    const openImageModal = () => setIsImageModalOpen(true);
    const closeImageModal = () => setIsImageModalOpen(false);

    return ( 
        <>
        {searchedUser ? (
  <div className="mt-6 bg-slate-900 p-6 rounded-2xl shadow-xl text-slate-200 border border-slate-700 space-y-8">
    {/* 🟡 USER DETAILS SECTION */}
    <div>
      <div className="bg-gradient-to-r from-blue-600/10 to-purple-600/10 rounded-2xl p-6 mb-6 border border-blue-500/20">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <MdAccountCircle className="text-white" size={20} />
          </div>
          <h3 className="text-xl font-semibold text-blue-400">
            User Details
          </h3>
        </div>
        <p className="text-slate-400 text-sm">
          Complete profile information and account details for the searched user.
        </p>
      </div>

      {/* Profile Picture + Basic Info */}
      <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
          <div className="relative group cursor-pointer" onClick={openImageModal}>
            {searchedUser?.user.avatar?.secure_url ? (
              <>
                <img
                  src={searchedUser.user.avatar.secure_url}
                  alt={`${searchedUser.name}'s profile`}
                  className="w-28 h-28 rounded-2xl border-3 border-blue-400 object-cover shadow-xl transition-transform group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/50 rounded-2xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <ZoomIn className="text-white w-6 h-6" />
                </div>
              </>
            ) : (
              <div className="w-28 h-28 bg-slate-700 rounded-2xl border-3 border-blue-400 flex items-center justify-center">
                <MdAccountCircle className="text-blue-400" size={56} />
              </div>
            )}
            <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-500 rounded-full border-4 border-slate-800 flex items-center justify-center">
              <div className="w-3 h-3 bg-white rounded-full"></div>
            </div>
          </div>

          <div className="flex-1 text-center sm:text-left">
            <div className="mb-6">
              <div className="flex items-center gap-3 mb-3 justify-center sm:justify-start">
                <h2 className="text-2xl font-bold text-white">{searchedUser.user.name || "N/A"}</h2>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-600/20 text-blue-400 border border-blue-500/30">
                  {searchedUser.user.role}
                </span>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 text-slate-300">
                <div className="flex items-center gap-2 justify-center sm:justify-start">
                  <div className="w-8 h-8 bg-slate-700 rounded-lg flex items-center justify-center">
                    <MdAccountCircle className="text-blue-400" size={16} />
                  </div>
                  <span className="text-sm">{searchedUser.user.email}</span>
                </div>
                <div className="flex items-center gap-2 justify-center sm:justify-start">
                  <div className="w-8 h-8 bg-slate-700 rounded-lg flex items-center justify-center">
                    <span className="text-green-400 text-xs">📅</span>
                  </div>
                  <span className="text-sm">Joined {new Date(searchedUser.user.createdAt).toLocaleDateString('en-US', { 
                    year: 'numeric', 
                    month: 'short', 
                    day: 'numeric' 
                  })}</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-slate-700/50 rounded-xl p-3 text-center">
                <p className="text-slate-400 text-xs mb-1">Status</p>
                <p className="text-green-400 font-semibold text-sm">Active</p>
              </div>
              <div className="bg-slate-700/50 rounded-xl p-3 text-center">
                <p className="text-slate-400 text-xs mb-1">Verification</p>
                <p className="text-blue-400 font-semibold text-sm">
                  {searchedUser.user.isVerified === "verified" ? "Verified" : "Not Verified"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* More Info Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
          <p className="text-slate-400 text-sm mb-1">Mobile Number</p>
          <p className="text-lg font-medium text-white">
            {searchedUser.user.mobileNumber || "N/A"}
          </p>
        </div>

        <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
          <p className="text-slate-400 text-sm mb-1">Gender</p>
          <p className="text-lg font-medium text-white">
            {searchedUser.user.gender || "N/A"}
          </p>
        </div>

        <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
          <p className="text-slate-400 text-sm mb-1">Country</p>
          <p className="text-lg font-medium text-white">
            {searchedUser.user.country || "N/A"}
          </p>
        </div>

        <div className="sm:col-span-2 lg:col-span-3 bg-slate-800 p-4 rounded-xl border border-slate-700">
          <p className="text-slate-400 text-sm mb-1">Joined On</p>
          <p className="text-lg font-medium text-white">
            {new Date(searchedUser.user.createdAt).toLocaleDateString('en-US', { 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </p>
        </div>
      </div>
    </div>

    {/* 🟢 PURCHASE / ORDERS SECTION */}
    <div>
      <h3 className="text-xl font-semibold text-green-400 mb-6">
        Purchase Details
      </h3>

      {searchedUser?.orders && searchedUser.orders.length > 0 ? (
        <div className="overflow-x-auto">
          <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="bg-slate-700/50 border-b border-slate-600">
                  <th className="py-3 px-4 text-left text-sm font-semibold text-slate-300">#</th>
                  <th className="py-3 px-4 text-left text-sm font-semibold text-slate-300">Course Name</th>
                  <th className="py-3 px-4 text-left text-sm font-semibold text-slate-300">Amount</th>
                  <th className="py-3 px-4 text-left text-sm font-semibold text-slate-300">Currency</th>
                  <th className="py-3 px-4 text-left text-sm font-semibold text-slate-300">Purchase Date</th>
                  <th className="py-3 px-4 text-left text-sm font-semibold text-slate-300">Status</th>
                </tr>
              </thead>
              <tbody>
                {searchedUser.orders.map((order, index) => (
                  <tr
                    key={order._id}
                    className="border-b border-slate-700/50 hover:bg-slate-700/30 transition-colors"
                  >
                    <td className="py-3 px-4 text-slate-300">{index + 1}</td>
                    <td className="py-3 px-4 text-white font-medium">
                      {order.course?.courseName || "N/A"}
                    </td>
                    <td className="py-3 px-4 text-green-400 font-semibold">
                      ₹{order.amount || 0}
                    </td>
                    <td className="py-3 px-4 text-slate-300">{order.currency}</td>
                    <td className="py-3 px-4 text-slate-300">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </td>
                    <td
                      className={`py-3 px-4 font-semibold ${
                        order.status === "SUCCESS"
                          ? "text-green-400"
                          : "text-red-400"
                      }`}
                    >
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-600/20 text-green-400 border border-green-500/30">
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* 🧾 Summary Info at bottom */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
              <div className="flex items-center justify-between">
                <span className="text-slate-400 text-sm">Total Courses Bought</span>
                <span className="text-green-400 font-bold text-lg">
                  {searchedUser.totalCoursesBought || 0}
                </span>
              </div>
            </div>
            <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
              <div className="flex items-center justify-between">
                <span className="text-slate-400 text-sm">Total Amount Spent</span>
                <span className="text-green-400 font-bold text-lg">
                  ₹
                  {searchedUser.orders
                    .reduce((sum, o) => sum + (o.amount || 0), 0)
                    .toLocaleString()}
                </span>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 text-center">
          <p className="text-slate-400">
            This user has not purchased any courses yet.
          </p>
        </div>
      )}
    </div>
  </div>
) : (
  <div className="mt-6 bg-slate-900 p-8 rounded-2xl shadow-xl text-slate-200 border border-slate-700 text-center">
    <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
      <MdAccountCircle className="text-slate-400" size={32} />
    </div>
    <h3 className="text-xl font-semibold text-slate-300 mb-2">
      No User Found
    </h3>
    <p className="text-slate-400 text-sm">
      There is no user associated with this email address
    </p>
  </div>
)}

  {/* Image Modal */}
  {isImageModalOpen && searchedUser?.user.avatar?.secure_url && (
    <div 
      className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={closeImageModal}
    >
      <div className="relative max-w-4xl max-h-full">
        <button
          onClick={closeImageModal}
          className="absolute -top-12 right-0 text-white hover:text-slate-300 transition-colors"
        >
          <X className="w-8 h-8" />
        </button>
        <img
          src={searchedUser.user.avatar.secure_url}
          alt={`${searchedUser.user.name}'s profile`}
          className="max-w-full max-h-[80vh] object-contain rounded-lg shadow-2xl"
        />
        <div className="text-center mt-4">
          <p className="text-white text-lg font-medium">{searchedUser.user.name}</p>
          <p className="text-slate-400 text-sm">{searchedUser.user.email}</p>
        </div>
      </div>
    </div>
  )}

        </>
     );
}

export default SearchedUser;