import React, { useEffect, useState } from 'react'
import '../css/hero.css'

function hero() {

    const items = [
        { id: 1, emoji: "🥗", name: "Sezar Salata", price: "65₺" },
        { id: 2, emoji: "🍝", name: "Fettuccine Alfredo", price: "85₺" },
        { id: 3, emoji: "🍰", name: "Tiramisu", price: "45₺" },
    ];


    const [time, setTime] = useState("");

    useEffect(() => {
        const interval = setInterval(() => {
            const now = new Date();
            // kullanıcının bulunduğu yerin yerel zamanı (tarih+saat)
            const formatted = now.toLocaleTimeString(undefined, {
                hour: "2-digit",
                minute: "2-digit"
            });
            setTime(formatted);
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    return (
        <section className='hero-section'>
            <div className='hero'>
                <div className='hero-left'>
                    <h1 className='hero-title'>QR Menünüzü Hemen <br /> Oluşturun</h1>
                    <p className='hero-subtitle'>QR kodunuzu okutun ve istekleriniz elinizde olsun.</p>
                    <div className='hero-link-div'>
                        <a href="#plans" className='hero-link'>
                            Planları Gör
                        </a>
                    </div>
                </div>

                <div className='hero-right'>
                    <div className='hero-right-camera-pictures'></div>
                    <div className='hero-right-clock'>{time}</div>
                    <div className='hero-right-phone-up'>
                        <div>📶</div>
                        <div>🛜</div>
                        <div>🔋</div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default hero
