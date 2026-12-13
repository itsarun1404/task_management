export default function Loader({ fullScreen = false, text = "Loading..." }) {
  return (
    <div className={fullScreen ? "loader loader--full" : "loader"}>
      <div className="spinner" />
      <span>{text}</span>
    </div>
  );
}
