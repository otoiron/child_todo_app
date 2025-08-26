import React from "react";
import styles from "./Footer.module.scss";

type Props = {
  data: {
    text: string;
    link: string;
  }[];
};

export const Footer: React.FC<Props> = ({ data }) => {
  return (
    <>
      {data.length > 0 && (
        <footer className={styles.wrapper}>
          <ul className={styles.list}>
            {data.map((item, index) => (
              <li className={styles.item} key={index}>
                <a href={item.link}>{item.text}</a>
              </li>
            ))}
          </ul>
        </footer>
      )}
    </>
  );
};

export default Footer;
