import { ArrowRightCircleIcon } from "lucide-react";
import Link from "next/link";
import { ReactNode } from "react";

interface CustomButtonProps {
  btnLink: string;
  btnText: string;
  newPage?: boolean;
  halign?: "left" | "center" | "right";
  icon?: ReactNode;
  iconPosition?: "left" | "right";
  iconSpacing?: string;
}

const ButtonCustom = ({
  btnLink,
  btnText,
  newPage = false,
  halign = "center",
  icon = <ArrowRightCircleIcon className="shrink-0" />,
  iconPosition = "right",
  iconSpacing = "ml-2.5"
}: CustomButtonProps) => {
  const halignment = {
    left: "text-left",
    center: "text-center",
    right: "text-right"
  }[halign];

  return (
    <div className={halignment}>
      <Link href={`${btnLink}`} target={newPage ? "_blank" : "_self"}>
        <span
          style={{ letterSpacing: "1px" }}
          className="min-w-56 inline-flex items-center gap-2 px-8 py-2.5 font-semibold text-[15px] bg-linear-to-r from-sky-500 to-gray-400 hover:from-sky-600 hover:to-blue-700 text-white rounded-full shadow-md hover:shadow-xl transition-all duration-300 hover:scale-102"
        >
          {icon && iconPosition === "left" && (
            <span className={iconSpacing.replace("ml", "mr")}>{icon}</span>
          )}
          {btnText}
          {icon && iconPosition === "right" && (
            <span className={iconSpacing.replace("mr", "ml")}>{icon}</span>
          )}
        </span>
      </Link>
    </div>
  );
};

export default ButtonCustom;