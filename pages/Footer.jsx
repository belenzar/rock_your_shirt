export default function Footer() {
const year = new Date().getFullYear();


return (
<footer className="text-center py-4">
<p className="text-sm">© {year} - Proyecto Talento Tech, React JS</p>
</footer>
);
}