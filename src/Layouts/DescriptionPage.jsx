import { motion } from "framer-motion";
import {
  FaChalkboardTeacher,
  FaClipboardList,
  FaStickyNote,
  FaUserFriends,
  FaBook,
  FaClock,
  FaQuestionCircle
} from "react-icons/fa";

function DescriptionPage({children}) {
    return (
      <>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="w-full max-w-5xl mt-10 bg-white rounded-3xl shadow-2xl p-6 md:p-10"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Course Features
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              { icon: <FaChalkboardTeacher />, text: "Daily Live Lectures" },
              {
                icon: <FaClipboardList />,
                text: "Daily Practice Sheets (DPP)",
              },
              { icon: <FaStickyNote />, text: "Daily Class Notes" },
              { icon: <FaUserFriends />, text: "1-on-1 Mentorship" },
              { icon: <FaClock />, text: "Extra Classes for Weak Students" },
              { icon: <FaBook />, text: "Teachers' Handwritten Notes" },
            ].map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.03 }}
                className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl shadow-sm hover:shadow-md transition"
              >
                <span className="text-indigo-500 text-xl">{item.icon}</span>
                <p className="text-gray-700 font-medium">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="w-full max-w-5xl mt-10 bg-white rounded-3xl shadow-2xl p-6 md:p-10"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <FaQuestionCircle className="text-indigo-500" /> FAQs
          </h2>

          <div className="space-y-4">
            <details className="group p-4 border rounded-xl bg-gray-50">
              <summary className="cursor-pointer font-semibold text-gray-800">
                What is the mode of classes?
              </summary>
              <p className="mt-2 text-gray-600">
                All classes are conducted online through live interactive
                sessions.
              </p>
            </details>
            <details className="group p-4 border rounded-xl bg-gray-50">
              <summary className="cursor-pointer font-semibold text-gray-800">
                Will I get recordings?
              </summary>
              <p className="mt-2 text-gray-600">
                Yes, all live sessions are recorded and accessible anytime.
              </p>
            </details>
            <details className="group p-4 border rounded-xl bg-gray-50">
              <summary className="cursor-pointer font-semibold text-gray-800">
                Is mentorship included?
              </summary>
              <p className="mt-2 text-gray-600">
                Yes, one-on-one mentorship is included for doubt solving and
                guidance.
              </p>
            </details>
          </div>
        </motion.div>
        {children}
      </>
    );
}

export default DescriptionPage;