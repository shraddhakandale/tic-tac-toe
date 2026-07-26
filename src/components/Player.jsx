import { useState } from "react";

const Player = ({initialName, symbol, isActive, onChangeName}) => {
    const [playerName, setPlayerName] = useState(initialName)
    const [isEditing, setIsEditing] = useState(false)
    let buttonText = "Edit"
    let editablePlayerName = <span className="player-name">{playerName}</span>
    function handleEditing(){
        setIsEditing(prevIsEditing => !prevIsEditing)
        if(isEditing){
          onChangeName(symbol, playerName)
        }
    }

    function handleChange(event){
        setPlayerName(event.target.value)
    }

    if(isEditing){
        buttonText = "Save"
        editablePlayerName = <input type="text" required onChange={handleChange} value={playerName}/>
    }

  return (
    <li className={isActive ? 'active' : undefined}>
      <span className="player">
        {editablePlayerName}
        <span className="player-symbol">{symbol}</span>
      </span>
      <button onClick={handleEditing}>{buttonText}</button>
    </li>
  );
};
export default Player;
