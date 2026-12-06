import { CONST_COMPANY } from "@/config/company";
import Link from "next/link";
import { ReactNode } from "react";

interface LinkUrlProps {
  title?: ReactNode;
  UrlLink?: string;
  hoverColor?: string;
  newPage?: boolean;
}

const LinkUrl: React.FC<LinkUrlProps> = ({
  title = CONST_COMPANY.company.brandName,
  UrlLink = "/",
  hoverColor = "blue-500",
  newPage = false,
}) => {
  return (
    <Link
      href={`${UrlLink}`}
      target={newPage ? "_blank" : "_self"}
      className={`font-semibold hover:text-${hoverColor}`}
    >
      {title}
    </Link>
  );
};

export default LinkUrl;
