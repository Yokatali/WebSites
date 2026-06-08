import React, { useState } from 'react';
import '../css/qrsection.css'

function qrsection() {

    const options = [
        {
            name: "Metal",
            img: "src/images/qrmetal.png",
        },
        {
            name: "Tahta",
            img: "src/images/qrtahta.png",
        }
    ];

    const [selected, setSelected] = useState(options[0]);

    return (
        <section id='qrsection' className='qr-section'>
            <nav className="qr-nav">QR MENU Seçenekleri</nav>
            <div className='qr-left-nav'>
                <div className='qr-parent-div'>
                    {options.map((option) => (
                        <div
                            className={`qr-item-div ${selected?.name === option.name ? "active" : ""}`}
                            key={option.name}
                            onClick={() => setSelected(option)}
                        >
                            {option.name}
                        </div>
                    ))}
                </div>
            </div>

            <div className='qr-right-div'>
                <img src={selected.img}
                    alt={selected.name}
                    className='qr-image'
                />
            </div>
        </section>
    )
}

export default qrsection
