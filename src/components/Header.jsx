function Header({Sundown}) {
  return (
    <div className="header">
      <h1>React Training Ecommerce Dashboard</h1>
      <h3>{Sundown.PartyName} PARTY </h3>
      <button className="header-button">Logout</button>
    </div>
  );
}   

export default Header;