export default function TabButtons({children, /*onSelect,*/ isSelected, ...props}) {
    return (
        <li>
            {/* on JSX just for add class css using className */}
            <button className={isSelected ? "active" : ""} {...props}>{children}</button>
        </li>
    )
}

// NB sintak of forwarding props -> ...props and implement to button