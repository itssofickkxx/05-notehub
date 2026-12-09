import css from "./Loader.module.css";

function Loader() {
  return (
    <p className={css.text} role="status" aria-live="polite">
      Loading notes, please wait...
    </p>
  );
}

export default Loader;
