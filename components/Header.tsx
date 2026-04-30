import Logo from './header/Logo';
import Navigation from './header/Navigation';
import HeaderButtons from './header/HeaderButtons';

export default function Header() {
  return (
    <header style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '16px 5%',
      maxWidth: '1400px',
      margin: '0 auto',
      width: '100%',
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 100,
      backgroundColor: 'transparent'
    }}>
      <Logo />
      <Navigation />
      <HeaderButtons />
    </header>
  );
}
