import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} NoteApp • Built with MERN</p>
    </footer>
  );
};

export default Footer;
