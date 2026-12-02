export default function Header({ hasRoom, onNewRoom }) {
  return (
    <header className="site-header">
      <div className="brand">RoomCraft</div>
      {hasRoom && (
        <button className="text-button" onClick={onNewRoom}>
          Новая комната
        </button>
      )}
    </header>
  );
}
