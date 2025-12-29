import { Link } from 'react-router';
import logo from '../assets/logo.svg';
import './lateral-menu.css';

export const LateralMenu = () => (
  <div className='lateral-menu'>
    <Link to='/'>
      <img className='logo-image' src={logo} />
    </Link>
    <div className='menu-entries'>
      <Link to='/'>Projects</Link>
      <Link to='/about'>About</Link>
      <Link to='/contact'>Contact</Link>
      {/* <Link to='/blog'>Blog</Link> */}
    </div>
  </div>
);

export const MobileLateralMenu = () => (
  <div className='lateral-menu-mobile'>
    <Link to='/'>
      <img className='logo-image-mobile' src={logo} />
    </Link>
    <div className='menu-entries'>
      <Link to='/'>Projects</Link>
      <Link to='/about'>About</Link>
      <Link to='/contact'>Contact</Link>
      {/* <Link to='/blog'>Blog</Link> */}
    </div>
  </div>
);

// <div className='menu-entries'>
//   <Link to='/'>Projects</Link>
//   <Link to='/about'>About</Link>
//   <Link to='/contact'>Contact</Link>
//   {/* <Link to='/blog'>Blog</Link> */}
// </div>
