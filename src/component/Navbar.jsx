import { CircleX, Menu } from "lucide-react";
import Link from "./Link";
import { useState } from "react";
const navItems = [
  {
    id: 1,
    title: "Home",
    path: "/",
  },
  {
    id: 2,
    title: "Products",
    path: "/products",
  },
  {
    id: 3,
    title: "Categories",
    path: "/categories",
    isDropdown: true,
  },
  {
    id: 4,
    title: "About",
    path: "/about",
  },
  {
    id: 5,
    title: "Contact",
    path: "/contact",
  },
];
const links = navItems.map((navLink) => (
  <Link key={navLink.id} navLink={navLink}></Link>
));
function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <nav
        className="flex justify-between items-center w-11/12 mx-auto
       p-5 bg-gray-500 text-white "
      >
        <span
          onClick={() => setOpen(!open)}
          className="flex items-center gap-2 "
        >
          {open ? (
            <CircleX className="md:hidden"></CircleX>
          ) : (
            <Menu className="md:hidden"></Menu>
          )}

          <ul
            className={`md:hidden absolute rounded-2xl  bg-amber-200 duration-1000 ${open ? "top-15" : "-top-45"} p-5 transform-3d text-black`}
          >
            {links}
          </ul>

          <h1 className="font-bold text-2xl ">Firoz.</h1>
        </span>
        <ul className="md:flex gap-3 hidden">{links}</ul>
        <button className="btn">Download</button>
      </nav>
    </>
  );
}
export default Navbar;
