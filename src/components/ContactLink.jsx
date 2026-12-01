import { useUi } from '../context/UiContext';
import { scrollToId } from '../utils/scroll';

// "Start a project" style links: scroll to the enquiry form in the footer
// without leaving the current page (same as the original #contact link).
export default function ContactLink({ className = '', children, style, onNavigate }) {
  const { setMenuOpen } = useUi();
  const handleClick = (e) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigate && onNavigate();
    // Wait a frame so the mobile menu has closed and page scrolling is unlocked.
    requestAnimationFrame(() => scrollToId('contact'));
  };
  return (
    <a href="#/?section=contact" className={className} style={style} onClick={handleClick}>
      {children}
    </a>
  );
}
