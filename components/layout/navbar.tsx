import { nav } from "framer-motion/client";

export default function navbar(){
    return (
        <nav className="fixed top-0 left-0 w-full z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
                {/* Logo */}
                <h1 className="text-xl font-bold text-white">
                    Portofolio
                </h1>

                {/* Menu */}
                <ul className="hidden gap-8 text-sm font-medium text-slate-300 md:flex">
                    <li>
                        <a href="#about" className="hover:text-blue-400 transition">
                            About
                        </a>
                    </li>
                    <li>
                        <a href="#skill" className="hover:text-blur-400 transition">
                            Skill
                        </a>
                    </li>
                    <li>
                        <a href="#projects" className="hover:text-blue-400 transition">
                            Projects
                        </a>
                    </li>
                    <li>
                        <a href="#contact" className="hover:text-blue-400 transition">
                            Contact
                        </a>
                    </li>
                </ul>
            </div>
        </nav>
    );
}