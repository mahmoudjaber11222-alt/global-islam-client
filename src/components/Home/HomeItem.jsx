import { Link } from "react-router-dom";
import styles from "./HomeItem.module.css";
import useLanguage from "../../hooks/useLanguage";

function HomeItem({ icon, title, description, to, onClick, featured = false }) {
  const { selectedLanguage } = useLanguage();
  return (
    <Link
      style={{
        direction: selectedLanguage === "ar" ? "rtl" : "ltr"
        // HomeItem:
      }}
      onClick={onClick}
      to={to}
      className={`${styles.homeItem} ${featured ? styles.featured : ""}`}
    >
      <div className={styles.backgroundIcon}>{icon}</div>

      <div className={styles.content}>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>

      <span className={styles.arrow}>→</span>
    </Link>
  );
}

export default HomeItem;
