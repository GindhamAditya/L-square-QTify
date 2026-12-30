
import styles from "./RightNavigation.module.css";
import rightArrow from "../../assets/rarrow.svg";

function RightNavigation({ onClick }) {
  return (
    <button
      className={styles.navigationButton}
      onClick={onClick}
    >
      <img src={rightArrow} alt="Next" />
    </button>
  );
}

export default RightNavigation;
