import { useSelector } from "react-redux";
import { MdAccountCircle } from "react-icons/md";

function SearchedUser() {
    const { searchedUser } = useSelector((state) => state.users);
    return ( 
        <>
        {searchedUser ? (
  <div className="mt-6 bg-gray-800 p-6 rounded-lg shadow-md text-gray-200 border border-gray-700 space-y-8">
    {/* 🟡 USER DETAILS SECTION */}
    <div>
      <h3 className="text-xl font-semibold text-amber-400 mb-4">
        User Details
      </h3>

      {/* Profile Picture + Basic Info */}
      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 mb-6">
        {searchedUser?.user.avatar?.secure_url ? (
          <img
            src={searchedUser.user.avatar.secure_url}
            alt={`${searchedUser.name}'s profile`}
            className="w-24 h-24 rounded-full border-2 border-amber-400 object-cover"
          />
        ) : (
          <MdAccountCircle className="text-amber-400" size={80} />
        )}

        <div>
          <p className="text-gray-400 text-sm">Name</p>
          <p className="text-lg font-medium">{searchedUser.user.name || "N/A"}</p>

          <p className="text-gray-400 text-sm mt-2">Email</p>
          <p className="text-lg font-medium">{searchedUser.user.email}</p>
        </div>
      </div>

      {/* More Info Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <p className="text-gray-400 text-sm">Role</p>
          <p className="text-lg font-medium">{searchedUser.user.role}</p>
        </div>

        <div>
          <p className="text-gray-400 text-sm">Mobile Number</p>
          <p className="text-lg font-medium">
            {searchedUser.user.mobileNumber || "N/A"}
          </p>
        </div>

        <div>
          <p className="text-gray-400 text-sm">Gender</p>
          <p className="text-lg font-medium">
            {searchedUser.user.gender || "N/A"}
          </p>
        </div>

        <div>
          <p className="text-gray-400 text-sm">Country</p>
          <p className="text-lg font-medium">
            {searchedUser.user.country || "N/A"}
          </p>
        </div>

        <div className="sm:col-span-2">
          <p className="text-gray-400 text-sm">Joined On</p>
          <p className="text-lg font-medium">
            {new Date(searchedUser.user.createdAt).toLocaleDateString()}
          </p>
        </div>
      </div>
    </div>

    {/* 🟢 PURCHASE / ORDERS SECTION */}
    <div>
      <h3 className="text-xl font-semibold text-amber-400 mb-4">
        Purchase Details
      </h3>

      {searchedUser?.orders && searchedUser.orders.length > 0 ? (
        <div className="overflow-x-auto">
          <table className="w-full border border-gray-700 rounded-lg">
            <thead>
              <tr className="bg-gray-700 text-amber-400">
                <th className="py-2 px-4 text-left">#</th>
                <th className="py-2 px-4 text-left">Course Name</th>
                <th className="py-2 px-4 text-left">Amount</th>
                <th className="py-2 px-4 text-left">Currency</th>
                <th className="py-2 px-4 text-left">Purchase Date</th>
                <th className="py-2 px-4 text-left">Status</th>
              </tr>
            </thead>
            <tbody>
              {searchedUser.orders.map((order, index) => (
                <tr
                  key={order._id}
                  className="border-t border-gray-700 hover:bg-gray-700/40"
                >
                  <td className="py-2 px-4">{index + 1}</td>
                  <td className="py-2 px-4">
                    {order.course?.courseName || "N/A"}
                  </td>
                  <td className="py-2 px-4 text-green-400">
                    ₹{order.amount || 0}
                  </td>
                  <td className="py-2 px-4">{order.currency}</td>
                  <td className="py-2 px-4">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </td>
                  <td
                    className={`py-2 px-4 font-semibold ${
                      order.status === "SUCCESS"
                        ? "text-green-400"
                        : "text-red-400"
                    }`}
                  >
                    {order.status}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* 🧾 Summary Info at bottom */}
          <div className="mt-4 flex justify-between text-sm text-gray-400">
            <span>
              Total Courses Bought:{" "}
              <span className="text-green-400 font-semibold">
                {searchedUser.totalCoursesBought || 0}
              </span>
            </span>
            <span>
              Total Amount Spent:{" "}
              <span className="text-green-400 font-semibold">
                ₹
                {searchedUser.orders
                  .reduce((sum, o) => sum + (o.amount || 0), 0)
                  .toLocaleString()}
              </span>
            </span>
          </div>
        </div>
      ) : (
        <p className="text-gray-400 text-sm">
          This user has not purchased any courses yet.
        </p>
      )}
    </div>
  </div>
) : (
  <div className="mt-6 bg-gray-800 p-6 rounded-lg shadow-md text-gray-200 border border-gray-700">
    <h3 className="text-xl font-semibold text-amber-400 mb-4 text-center">
      There is No User Details Associated with this Email Address
    </h3>
  </div>
)}

        </>
     );
}

export default SearchedUser;