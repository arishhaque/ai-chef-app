import reactLogo from '../assets/react.svg'

export function Header() {
  return (
    <>
      <header className="header">
        <img src={reactLogo} alt="React Logo" />
        <h1>Chef AI</h1>
      </header>
    </>
  )
}

export default Header;
