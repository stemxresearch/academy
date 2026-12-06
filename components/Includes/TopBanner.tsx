import React from "react";

interface TopBannerHomeProps {
  pageName: string;
  pageTitle: string;
  description: string;
  background?: string;
}

const TopBannerHome: React.FC<TopBannerHomeProps> = ({
  pageName,
  pageTitle,
  description,
  background = "",
}) => {
  const containerStyle: React.CSSProperties = {
    margin: '-15px -12px 15px -12px',
    padding: '65px 25px',
    textAlign: 'center',
    background: `${background}`,
    backgroundPosition: 'center',
  };

  return (
    <div style={containerStyle} className="dark:border-strokedark dark:bg-boxdark">
      <h1 className="text-5xl mt-4 uppercase">
        {pageName}
      </h1>
      <div className="text-5xl my-5 font-semibold">
        {pageTitle}
      </div>
      <h3 className="text-xl my-7 font-semibold">{description}</h3>
    </div>
  );
};

export default TopBannerHome;