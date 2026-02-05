import { HomeProps } from '@/utils/home.type';
import styles from './styles.module.scss';
import { Clock, Mail, Map, Phone } from 'lucide-react';

export function Footer({ object }: HomeProps) {
    return (
        <footer className={styles.footer} id='contatos'>
            <section className={styles.section}>
                <h3 className={styles.title}>Contatos</h3>
                <div className={styles.content}>
                    <div className={styles.item}>
                        <Mail size={28} color="#fff" />
                        <div>
                            <strong>Email</strong>
                            <p>{object.metadata.contact.email}</p>
                        </div>
                    </div>

                    <div className={styles.item}>
                        <Phone size={28} color="#fff" />
                        <div>
                            <strong>Telefone</strong>
                            <p>{object.metadata.contact.phone}</p>
                        </div>
                    </div>



                    <div className={styles.item}>
                        <Map size={28} color="#fff" />
                        <div>
                            <strong>Endereço</strong>
                            <p>{object.metadata.contact.address}</p>
                        </div>
                    </div>



                    <div className={styles.item}>
                        <Clock size={28} color="#fff" />
                        <div>
                            <strong>Horário</strong>
                            <p>{object.metadata.contact.time}</p>
                        </div>
                    </div>
                </div>
            </section>
            <a
                href={object.metadata.cta_button.url}
                target='_brank'
                className={styles.link}>
                <Phone size={28} color="#fff" />
                {object.metadata.cta_button.title}
            </a>
            {/* <p className={styles.copy}>
                Todos os direitos reservados. &copy; {object.title} @{new Date().getFullYear()}
            </p> */}
        </footer>
    );
}
