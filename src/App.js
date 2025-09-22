import React, {useState} from "react";
import './App.css';

function App() {

    const [wpEmail, setWpEmail] = useState("");
    const [wpPassword, setWpPassword] = useState("");
    const [wpPasswordRepeat, setWpPasswordRepeat] = useState("");
    const [wpMessage, setWpMessage] = useState("");

    const [onetEmail, setOnetEmail] = useState("");
    const [onetPassword, setOnetPassword] = useState("");
    const [onetMessage, setOnetMessage] = useState("");

    const [gmailEmail, setGmailEmail] = useState("");
    const [gmailPassword, setGmailPassword] = useState("");
    const [gmailMessage, setGmailMessage] = useState("");

    const handleWpLogin = () => {
        if (!wpEmail.includes("@")) {
            setWpMessage("Nieprawidłowy adres e-mail");
            return;
        }
        if (wpPassword !== wpPasswordRepeat) {
            setWpMessage("Hasła się różnią");
            return;
        }
        setWpMessage("Witaj");
    };
    const handleOnetLogin = () => {
        if (!onetEmail.includes("@")) {
            setOnetMessage("Nieprawidłowy adres e-mail");
            return;
        }
        setOnetMessage("Witaj");
    };
    const handleGmailLogin = () => {
        if (!gmailEmail.includes("@")) {
            setGmailMessage("Nieprawidłowy adres e-mail");
            return;
        }
        setOnetMessage("Witaj");
    };



    return (
    <div className="container">
      <h1>Strony logowania</h1>
        <div className="login-box wp">
            <h2>Wp Konto</h2>
            <h2 className="zaloguj">Zaloguj się</h2>
            <input
                type="email"
                placeholder="Adres e-mail:"
                value={wpEmail}
                onChange={e => setWpEmail(e.target.value)}
            />
            <input
                type="password"
                placeholder="Hasło"
                value={wpPassword}
                onChange={e => setWpPassword(e.target.value)}
            />
            <input
                type="password"
                placeholder="Powtórz hasło"
                value={wpPasswordRepeat}
                onChange={e => setWpPasswordRepeat(e.target.value)}
            />
            <button onClick={handleWpLogin}>Zaloguj się</button>
            <p className="options">{wpMessage}</p>
            <p className="opcje">Nie pamiętasz hasła?</p>
        </div>
        <div className="login-box onet">
            <h2>Onet Poczta</h2>
            <input
                type="email"
                placeholder="Adres e-mail:"
                value={onetEmail}
                onChange={e => setOnetEmail(e.target.value)}
            />
            <p className="opcje">Nie pamiętam hasła</p>
            <input
                type="password"
                placeholder="Hasło"
                value={onetPassword}
                onChange={e => setOnetPassword(e.target.value)}
            />
            <button onClick={handleOnetLogin}>Dalej</button>
            <p className="options">{onetMessage}</p>
            <p className="opcje2">NIE MASZ KONTA?</p>
            <button>Zarejestruj się</button>
        </div>
        <div className="login-box Gmail">
            <h2>Gmail</h2>
            <input
                type="email"
                placeholder="Adres e-mail lub telefon: "
                value={gmailEmail}
                onChange={e => setGmailEmail(e.target.value)}
            />
            <p className="opcje">Nie pamiętasz adresu?</p>
            <input
                type="password"
                placeholder="Hasło"
                value={gmailPassword}
                onChange={e => setGmailPassword(e.target.value)}
            />
            <p className="opcje">Nie pamiętasz adresu?</p>
            <button onClick={handleGmailLogin}>Dalej</button>
            <p className="options">{gmailMessage}</p>
            <button>Utwórz konto</button>
        </div>
    </div>
  );
}

export default App;
