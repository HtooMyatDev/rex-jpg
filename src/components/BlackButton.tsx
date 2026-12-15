import { Link } from "react-router";

interface ButtonProps {
  text: string;
  to?: string; // internal route e.g. "/Gallery"
  href?: string; // external URL
  onClick?: () => void;
}

const BlackButton = ({ text, to, href, onClick }: ButtonProps) => {
  const cls =
    "px-6 py-3 bg-[var(--text)] text-[var(--bg)] cursor-pointer inline-block hover:bg-[var(--accent)] hover:text-white transition-colors duration-200 font-sans";

  if (to)
    return (
      <Link to={to} className={cls}>
        {text}
      </Link>
    );
  if (href)
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {text}
      </a>
    );
  return (
    <button className={cls} onClick={onClick}>
      {text}
    </button>
  );
};

export default BlackButton;
