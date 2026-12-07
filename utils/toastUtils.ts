import { ReactNode } from "react";
import { toast } from "react-toastify";

export const showSuccessToast = (message: string | ReactNode) => {
  toast.success(message, {
    position: "top-right",
    autoClose: 3000,
    hideProgressBar: false,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
    className: "border border-slate-300 !rounded-[3px] mt-10 pt-4",
  });
};

export const showErrorToast = (message: string | ReactNode) => {
  toast.error(message, {
    position: "top-right",
    autoClose: 5000,
    hideProgressBar: false,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
    className: "border border-slate-300 !rounded-[3px] mt-10",
  });
};