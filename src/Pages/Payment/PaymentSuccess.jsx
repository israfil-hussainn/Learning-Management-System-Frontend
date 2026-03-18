import { useNavigate } from "react-router-dom";
import HomeLayout from "../../Layouts/HomeLayout";
import { motion } from "framer-motion";
import { FaCheckCircle } from "react-icons/fa";

function PaymentSuccess() {
    const navigate = useNavigate()
    return ( 
        <HomeLayout>
             <div className="min-h-screen flex items-center justify-center bg-green-400 p-5">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5 }}
        className="bg-white dark:bg-slate-900 shadow-2xl rounded-3xl p-10 max-w-md text-center"
      >
        <FaCheckCircle className="text-green-500 text-6xl mb-5 mx-auto" />
        <h1 className="text-3xl font-extrabold text-gray-900 dark:text-slate-100 mb-3">
          Payment Successful!
        </h1>
        <p className="text-gray-600 dark:text-slate-300 mb-6">
          Thank you for purchasing the course. You can now access all the content.
        </p>
        <button
          onClick={() => navigate("/home/study")}
          className="py-3 px-6 bg-green-500 text-white rounded-xl shadow hover:bg-green-600 transition"
        >
          Go to Courses
        </button>
      </motion.div>
    </div>
        </HomeLayout>
     );
}

export default PaymentSuccess;