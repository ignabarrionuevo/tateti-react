function Tile({ value, onClick }) {
  return (
    <button
      className="btn btn-outline-dark"
      style={{ width: 80, height: 80, fontSize: 24 }}
      onClick={onClick}
    >
      {value}
    </button>
  )
}

export default Tile