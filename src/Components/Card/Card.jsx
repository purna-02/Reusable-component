import styles from "./Card.module.css";
function Card({ title, children }) {
  return (
    <div className={styles.card}>
      <h2>{title}</h2>
      {children}
    </div>
  );
}
export default Card;