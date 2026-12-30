
import styles from "./LeftNavigation.module.css";
import leftArrow from "../../assets/larrow.svg";

function LeftNavigation({ onClick }) {
  return (
    <button
      className={styles.navigationButton}
      onClick={onClick}
    >
      <img src={leftArrow} alt="Previous" />
    </button>
  );
}

export default LeftNavigation;
