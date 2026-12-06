import React from "react";
import Image, { StaticImageData } from "next/image";
import styles from "./ClientLogos.module.css";

interface ClientLogo {
  id: number;
  alt: string;
  src: StaticImageData | string;
  width?: number;
  height?: number;
}

interface ClientLogosProps {
  logos: ClientLogo[];
  speed?: "slow" | "normal" | "fast";
  pauseOnHover?: boolean;
  className?: string;
}

const ClientLogos: React.FC<ClientLogosProps> = ({
  logos,
  speed = "normal",
  pauseOnHover = true,
  className = "",
}) => {
  // Duplicate once for a seamless loop
  const duplicatedLogos = [...logos, ...logos];

  const speedClasses = {
    slow: styles.logosTrackSlow,
    normal: styles.logosTrackNormal,
    fast: styles.logosTrackFast,
  };

  const speedClass = speedClasses[speed] ?? styles.logosTrackNormal;

  return (
    <div className={`rounded-full py-8 ${styles.logosContainer} ${className}`}>
      <div
        className={`${styles.logosInner} ${
          pauseOnHover ? styles.pauseOnHover : ""
        }`}
      >
        <div className={`${styles.logosTrack} ${speedClass}`}>
          {duplicatedLogos.map((logo, index) => (
            <div
              key={`${logo.id}-${index}`}
              className={styles.logoItem}
            >
              <Image
                src={logo.src}
                alt={logo.alt}
                width={logo.width || 120}
                height={logo.height || 40}
                className={styles.logoImage}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ClientLogos;