import { HomeProps } from '@/utils/home.type';
import styles from './styles.module.scss';
import Image from 'next/image';

export function Services({ object }: HomeProps) {
    return (
        <>
            <section className={styles.containerAbout}>
                <article className={styles.innerAbout}>
                    <h2 className={styles.title}>Sobre</h2>
                    <p>{object.metadata.about.description}</p>
                </article>

                <div className={styles.bannerAbout}>
                    <Image
                        className={styles.imageAbout}
                        src={object.metadata.about.banner.url}
                        alt="Imagem ilustrativa sobre a DevMotors"
                        fill={true}
                        quality={100}
                        priority={true}
                        sizes="(max-width: 480px), (max-width: 1024px) 75w, 50vw"
                    />
                </div>
            </section>

            <h2 className={styles.servicesTitle}>Conheça nossos serviços</h2>

            <section className={styles.services} id="servicos">
                {
                    object.metadata.about.services.map(service => (
                        <article className={styles.service} key={service.description}>
                            <div className={styles.innerService}>
                                <Image
                                    className={styles.imageService}
                                    src={service.image.url}
                                    alt="Imagem ilustrativa sobre os serviços"
                                    fill={true}
                                    quality={100}
                                    priority={true}
                                    sizes="(max-width: 480px), (max-width: 1024px) 75w, 50vw"
                                />
                            </div>
                            <p>{service.description}</p>
                        </article>
                    ))
                }
            </section>
        </>
    )
}
