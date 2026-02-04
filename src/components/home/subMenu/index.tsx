"use client";

import Link from "next/link";
import styles from "./styles.module.scss";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { MenuProps } from "@/utils/menu.type";

interface SubMenuProps {
    menu: MenuProps
}

export function Submenu({ menu }: SubMenuProps) {
    const [isOpen, setIsOpen] = useState(false);

    console.log(menu)

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth > 768) {
                setIsOpen(false);
            }
        }

        window.addEventListener("resize", handleResize);

        return () => {
            window.removeEventListener("resize", handleResize);
        }

    }, [isOpen]);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    }

    return (
        <section className={styles.submenu}>

            <div className={styles.menuIcon} onClick={toggleMenu}>
                <Menu size={34} color="#121212" />
                Menu
            </div>
            <ul className={`${isOpen ? styles.open : ""}`}>
                {isOpen && (
                    <div className={styles.closeButton} onClick={toggleMenu}>
                        <X size={34} color="#121212" />
                        Close
                    </div>
                )}
                {menu.objects.map(item => (
                    <li key={item.slug}>
                        <Link href={`/post/${item.slug}`}>
                            {item.title}
                        </Link>
                    </li>
                ))}
            </ul>
        </section>
    )
}
