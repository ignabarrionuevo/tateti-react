import { useState } from 'react'
import Tile from './Tile'

function Board() {
  const [tiles, setTiles] = useState(Array(9).fill(null))
  const [isXTurn, setIsXTurn] = useState(true)
  const [winner, setWinner] = useState(null)

  function calculateWinner(currentTiles) {
    const lines = [
      [0,1,2],[3,4,5],[6,7,8],
      [0,3,6],[1,4,7],[2,5,8],
      [0,4,8],[2,4,6]
    ]

    for (let [a,b,c] of lines) {
      if (
        currentTiles[a] &&
        currentTiles[a] === currentTiles[b] &&
        currentTiles[a] === currentTiles[c]
      ) {
        return currentTiles[a]
      }
    }
    return null
  }

  function handleClick(index) {
    if (tiles[index] || winner) return

    const newTiles = [...tiles]
    newTiles[index] = isXTurn ? 'X' : 'O'

    const newWinner = calculateWinner(newTiles)

    setTiles(newTiles)
    setIsXTurn(!isXTurn)
    setWinner(newWinner)
  }

  function resetGame() {
    setTiles(Array(9).fill(null))
    setIsXTurn(true)
    setWinner(null)
  }

  return (
    <div>
      <h4>
        {winner
          ? `Ganador: ${winner}`
          : `Turno: ${isXTurn ? 'X' : 'O'}`}
      </h4>

      <div className="d-flex flex-wrap mx-auto" style={{ width: 240 }}>
        {tiles.map((value, index) => (
          <Tile
            key={index}
            value={value}
            onClick={() => handleClick(index)}
          />
        ))}
      </div>

      <button className="btn btn-primary mt-3" onClick={resetGame}>
        Reiniciar
      </button>
    </div>
  )
}

export default Board
