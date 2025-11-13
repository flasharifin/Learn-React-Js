export default function TabButtons({children, onSelect, isSelected}) {
    return (
        <li>
            {/* on JSX just for add class css using className */}
            <button className={isSelected ? "active" : ""} onClick={onSelect}>{children}</button>
        </li>
    )
}