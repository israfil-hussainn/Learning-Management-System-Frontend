import { useNavigate } from "react-router-dom";
import HomeLayout from "../../Layouts/HomeLayout";
import { motion } from "framer-motion";
import { FaTimesCircle } from "react-icons/fa";

function PaymentFailed() {
    const navigate = useNavigate()
    return ( 
        <HomeLayout>
             <div className="min-h-screen flex items-center justify-center bg-red-300 p-5">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5 }}
        className="bg-white dark:bg-slate-900 shadow-2xl rounded-3xl p-10 max-w-md text-center"
      >
        <FaTimesCircle className="text-red-500 text-6xl mb-5 mx-auto" />
        <h1 className="text-3xl font-extrabold text-gray-900 dark:text-slate-100 mb-3">
          Payment Failed!
        </h1>
        <p className="text-gray-600 dark:text-slate-300 mb-6">
          Oops! Something went wrong with your payment. Please try again.
        </p>
        <button
          onClick={() => navigate(-1)}
          className="py-3 px-6 bg-red-500 text-white rounded-xl shadow hover:bg-red-600 transition"
        >
          Try Again
        </button>
      </motion.div>
    </div>
        </HomeLayout>
     );
}

export default PaymentFailed;