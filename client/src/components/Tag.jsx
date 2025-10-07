'use client'

import { useState } from "react";

function Tag({ children, onClick }) {
    const [active, setActive] = useState(false);

    function handleClick() {
        setActive(!active);
        if (handleClick) onClick(children);
    }

    return (
        <div className={`bg-primary/10 rounded-2xl text-sm px-6 py-2 cursor-pointer hover:bg-primary/20 ${active ? 'bg-primary/80 hover:bg-primary/70' : ''}`} onClick={handleClick}>
            {children}
        </div>
    )
}

export default Tag
