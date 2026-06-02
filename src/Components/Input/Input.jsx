import styles from "./Input.module.css";
function Input({ label, placeholder, type = "text" }) {
  return (
    <div className={styles.container}>
      <label>{label}</label>
      <input type={type} placeholder={placeholder} />
    </div>
  );
}
export default Input;