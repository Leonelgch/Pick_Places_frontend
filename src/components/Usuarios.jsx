export default function Usuarios({ id, username, isSelected, onSelectUser }) {
    
    return (
        
            <li className={isSelected ? 'active' : undefined}>
                <button onClick={()=>onSelectUser(id)}>{username}</button>
            </li>
    );
}
