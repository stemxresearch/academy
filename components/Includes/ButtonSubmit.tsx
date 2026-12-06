import React from "react";

interface ButtonProps {
  btnName: string;
  isLoading: boolean;
}

const ButtonSubmit: React.FC<ButtonProps> = ({ btnName, isLoading }) => {
  return (
    <button
      type="submit"
      className={`flex h-10 w-full justify-center rounded-md bg-indigo-600 px-3 pt-1.75 font-semibold leading-6 text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-indigo-600 ${
        isLoading ? "cursor-not-allowed bg-[#eee] hover:bg-[#eee]" : ""
      } `}
      disabled={isLoading}
    >
      {isLoading ? "Loading..." : btnName}
    </button>
  );
};

export default ButtonSubmit;
