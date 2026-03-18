import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import { verifyEmail as verifyEmailThunk } from "../../Redux/Slices/AuthSlice";

function VerifyEmail() {
  const { token } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    let cancelled = false;

    const run = async () => {
      if (!token) {
        toast.error("Invalid verification link");
        navigate("/login");
        return;
      }

      try {
        const res = await dispatch(verifyEmailThunk(token));
        const payload = res?.payload;

        if (payload?.success) {
          toast.success("Email verified successfully");
          if (!cancelled) navigate("/home");
          return;
        }

        toast.error(payload?.message || "Verification failed");
        navigate("/login");
      } catch {
        toast.error("Verification failed");
        navigate("/login");
      }
    };

    run();

    return () => {
      cancelled = true;
    };
  }, [dispatch, navigate, token]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-white to-indigo-50 dark:from-slate-950 dark:via-slate-950 dark:to-black px-4">
      <div className="w-full max-w-md rounded-3xl border border-slate-200/70 dark:border-slate-800 bg-white/80 dark:bg-white/5 backdrop-blur-xl shadow-2xl p-8 text-center">
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-slate-100">
          Verifying your email…
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Please wait, you’ll be redirected automatically.
        </p>
      </div>
    </div>
  );
}

export default VerifyEmail;
