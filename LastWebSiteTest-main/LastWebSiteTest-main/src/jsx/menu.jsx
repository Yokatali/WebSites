import { useState, useMemo } from "react";
import '../css/menu.css'


const MENU_ITEMS = [
    { id: "menu-1", title: "Menü 1", content: <MenuOne /> },
    { id: "menu-2", title: "Menü 2", content: <MenuTwo /> },
    { id: "menu-3", title: "Menü 3", content: <MenuThree /> },
];

function menu() {

    const [activeId, setActiveId] = useState(MENU_ITEMS[0].id);

    const activeItem = useMemo(
        () => MENU_ITEMS.find((m) => m.id === activeId),
        [activeId]
    );


    return (
        <section className="menu-section" id="menu">
            <nav className="menus-nav">Menüler</nav>
            <nav className="menu-left-nav">
                <ul className="menu-item-parent">
                    {MENU_ITEMS.map((item) => (
                        <div
                            className={`menu-item-div ${activeId === item.id ? "active" : ""}`}
                            key={item.id}
                            onClick={() => setActiveId(item.id)}
                        >
                            <div
                                aria-current={activeId === item.id ? "page" : undefined}
                            >
                                {item.title}
                            </div>
                        </div>
                    ))}
                </ul>
            </nav>

            <main tabIndex={-1}>
                <header>
                    <h2>{activeItem?.title}</h2>
                </header>
                <section>{activeItem?.content}</section>
            </main>
        </section>
    );
}

function MenuOne() {
    return (
        <section>
            <p>Bu, "Menü 1 örneğinin içerik alanı.</p>
            <p>Buraya dilediğin komponentleri/htmli koy.</p>
        </section>
    );
}

function MenuTwo() {
    return (
        <div>
            <p>Menü 2 içeriği.</p>
        </div>
    );
}

function MenuThree() {
    return (
        <div>
            <p>Menü 3 içeriği.</p>
        </div>
    );
}

export default menu
