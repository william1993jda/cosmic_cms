"use client"

import { Container } from "@/components/container"
import styles from "./[slug]/error.module.scss"
import Link from "next/link"

export default function Error() {
    return (
        <Container>
            <div className={styles.errorContainer}>
                <h1>Ocorreu um erro ao carregar a postagem.</h1>
                <p>Por favor, tente novamente mais tarde.</p>
                <Link href="/">Voltar para a página inicial</Link>
            </div>
        </Container>
    )
}
