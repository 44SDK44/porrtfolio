import "../styles/head.css";


function Header() {
  return (
    <header className="header">

      <div className="logo">
        <h1>MKK READYMADES</h1>
      </div>

      <nav className="navbar">
        <a href="#">Home</a>
        <a href="#">Collections</a>
        <a href="#">Wholesale</a>
        <a href="#">Contact</a>
      </nav>

      <div className="header-icons">
        <li></li>
        <li></li>
        <li><a href="">C:\Users\sdine\Music\Portfolio\Portfolio\src\assets\instagram-brands-solid-full.svg</a></li>
        <li><a href="">C:\Users\sdine\Music\Portfolio\Portfolio\src\assets\square-linkedin-brands-solid-full.svg</a></li>
        <li><a href="">C:\Users\sdine\Music\Portfolio\Portfolio\src\assets\whatsapp-brands-solid-full.svg</a></li>
        <li><a href="">C:\Users\sdine\Music\Portfolio\Portfolio\src\assets\x-twitter-brands-solid-full.svg</a></li>
      </div>

    </header>
  );
}

export default Header;