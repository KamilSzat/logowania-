import React from "react";
import "./App.css";

function App() {
    return (
        <div className="container">
            <h1>Strony logowania</h1>

            <div className="login-box wp">
                <h2>WP Konto</h2>
                <h3>Zaloguj się</h3>
                <input type="email" placeholder="Adres e-mail:" />
                <input type="password" placeholder="Hasło" />
                <input type="password" placeholder="Powtórz hasło" />
                <button>Zaloguj się</button>
                <p className="options">Witaj</p>
                <p className="opcje clickable">Nie pamiętasz hasła?</p>
            </div>

            <div className="login-box onet">
                <h2>Onet Poczta</h2>

                <div className="field-group">
                    <p className="forgot-password">Nie pamiętam hasła</p>
                    <input type="email" placeholder="Adres e-mail:" />
                </div>

                <input type="password" placeholder="Hasło" />
                <button>Dalej</button>
                <p className="options">Witaj</p>
                <p className="opcje2">NIE MASZ KONTA?</p>
                <button className="register">Zarejestruj się</button>
                <footer>
                    <a href="#">Polityka prywatności </a>    <a href="#">Kontakt</a>    <span className="lang-select">PL</span>
                    <p className="recaptcha-info">
                        <p className="pincer">2025 Ringier Axel Springer Polska. Wszelkie prawa zastrzeżone.</p> <br />
                        Ta witryna jest chroniona przez reCAPTCHA i obowiązuje na niej
                        <a href="#"> Polityka prywatności</a> oraz zastosowane
                        <a href="#"> Warunki usługi</a> Google.
                    </p>
                </footer>
            </div>
            <div className="login-box gmail">
                <h2>Gmail</h2>
                <input type="email" placeholder="Adres e-mail lub telefon:" />
                <p className="opcje clickable">Nie pamiętasz adresu?</p>
                <input type="password" placeholder="Hasło" />
                <button>Dalej</button>
                <p className="options">Witaj</p>
                <p className="opcje clickable">Nie masz konta?</p>
                <button className="create-account">Utwórz konto</button>
            </div>
        </div>
    );
}

export default App;
