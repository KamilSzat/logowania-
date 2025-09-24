import React from "react";
import "./App.css";

function App() {
    return (
        <div className="container">
            <h1>Strony logowania</h1>

            {/* WP Konto */}
            <div className="login-box wp">
                <div className="wp-header">
                    <img
                        src="https://a.wpimg.pl/a/i/profil2/wp_mobile_poczta.png"
                        alt="WP Konto"
                        className="wp-logo"
                    />
                </div>

                <h2 className="wp-heading">Zaloguj się</h2>

                <div className="form-group">
                    <input type="email" placeholder="Adres e-mail" />
                </div>

                <div className="form-group password-group">
                    <input type="password" placeholder="Hasło" />
                    <button type="button" className="show-password">
                        Pokaż hasło
                    </button>
                </div>

                <div className="form-group">
                    <input type="password" placeholder="Powtórz hasło" />
                </div>

                <button className="login-button">Zaloguj się</button>

                <p className="forgot-password">Nie pamiętasz hasła?</p>

                <p className="divider-text">
                    <span>lub zaloguj się przez</span>
                </p>

                <div className="social-login">
                    <div className="social" title="Google">
                        G
                    </div>
                    <div className="social" title="Facebook">
                        f
                    </div>
                    <div className="social" title="Apple">
                        
                    </div>
                </div>

                <p className="create-account-link">Załóż nowe konto</p>
            </div>

            {/* Onet */}
            <div className="login-box onet">
                <div className="onet-logo">
                    <img
                        src="https://lirp.cdn-website.com/ee6d453b/dms3rep/multi/opt/logo-onetpoczta-1920w.png"
                        alt="Onet logo"
                    />
                </div>

                <h2 className="heading-onet">Poczta Onet – bezpieczne logowanie</h2>
                <p className="subheading">przy pomocy konta Onet</p>
                <div className="field-group">
                    <p className="forgot-password">Nie pamiętam hasła</p>
                    <div className="form-group full-width">
                        <label htmlFor="onet-email">Adres e-mail</label>
                        <input id="onet-email" type="email" />
                    </div>
                </div>

                <div className="form-group">
                    <label htmlFor="onet-password">Hasło</label>
                    <input id="onet-password" type="password" />
                </div>

                <button>Dalej</button>
                <p className="divider-text">NIE MASZ KONTA?</p>
                <button className="register">Zarejestruj się</button>

                <footer>
                    <a href="#">Polityka prywatności</a>
                    <a href="#">Kontakt</a>
                    <span className="lang-select">PL</span>
                    <p className="recaptcha-info">
                        <p className="pincer">
                            2025 Ringier Axel Springer Polska. Wszelkie prawa zastrzeżone.
                        </p>
                        <br />
                        Ta witryna jest chroniona przez reCAPTCHA i obowiązuje na niej
                        <a href="#"> Polityka prywatności</a> oraz zastosowane
                        <a href="#"> Warunki usługi</a> Google.
                    </p>
                </footer>
            </div>

            {/* Gmail */}
            <div className="login-box gmail">
                <h2>Zaloguj się</h2>
                <div className="form-group floating-label">
                    <input
                        id="gmail-email"
                        type="email"
                        placeholder=" "
                        className="floating-input"
                    />
                    <label htmlFor="gmail-email">Adres e-mail lub telefon</label>
                </div>
                <p className="opcje clickable" style={{ textAlign: "right", marginBottom: "32px" }}>
                    Nie pamiętasz adresu?
                </p>
                <button>Dalej</button>
                <p className="opcje clickable" style={{ textAlign: "center", marginTop: "24px" }}>
                    Nie masz konta? <button className="create-account">Utwórz konto</button>
                </p>
            </div>
        </div>
    );
}

export default App;
