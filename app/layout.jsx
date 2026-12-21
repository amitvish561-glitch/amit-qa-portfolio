import "@fontsource-variable/manrope/index.css";
import "./style.css";
export const metadata = {
  title: "Amit Vishwakarma | QA Analyst in Mumbai",
  description:
    "Manual and automated web testing across digital signage, meeting management and e-commerce. Explore my projects and try a live QA demo.",
};
export default function Layout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
