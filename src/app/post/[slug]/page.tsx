import { getItemBySlug } from '@/utils/actions/get-data'
import styles from './styles.module.scss'
import { PostProps } from '../../../utils/post.type'
import { Hero } from '@/components/hero'
import { Phone } from 'lucide-react'
import { Container } from '@/components/container'
import Image from 'next/image'
import { Metadata } from 'next';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {

    try {
        const { objects }: PostProps = await getItemBySlug((await params).slug)
            .catch(() => {
                return {
                    title: 'DevMotors - sua oficina especializada',
                    description: 'Oficinas de carros especializadas em diversas marcas e modelos.'
                }
            })

        return {
            title: objects[0].title,
            description: objects[0].metadata.description.text,
            openGraph: {
                title: objects[0].title,
                description: objects[0].metadata.description.text,
                url: `https://devmotors.com.br/post/${objects[0].slug}`,
                siteName: "DevMotors",
                images: [objects[0].metadata.banner.url],
            },
        }

    } catch (error) {
        return {
            title: 'DevMotDevMotors - sua oficina especializada',
            description: 'Oficinas de carros especializadas em diversas marcas e modelos.'
        }
    }
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
    const { objects }: PostProps = await getItemBySlug((await params).slug)

    return (
        <>
            <Hero
                heading={objects[0].title}
                buttonTitle={objects[0].metadata.button.title}
                buttonUrl={objects[0].metadata.button.url}
                bannerUrl={objects[0].metadata.banner.url}
                icon={<Phone size={24} color="#FFF" />}
            />

            <Container>
                <section className={styles.about}>
                    <article className={styles.innerAbout}>
                        <h1 className={styles.title}>
                            {objects[0].metadata.description.title}
                        </h1>
                        <p>
                            {objects[0].metadata.description.text}
                        </p>
                        {objects[0].metadata.description.button_active && (
                            <a
                                href={objects[0].metadata.description.button_url as string}
                                target='_blank'
                                className={styles.link}
                            >
                                {objects[0].metadata.description.button_title}
                            </a>
                        )}
                    </article>

                    <div className={styles.bannerAbout}>
                        <Image
                            src={objects[0].metadata.description.banner.url}
                            className={styles.image}
                            alt={objects[0].title}
                            quality={100}
                            fill={true}
                            priority={true}
                            sizes="(max-width: 480px), (max-width: 1024px) 75w, 50vw"
                        />
                    </div>
                </section>
            </Container>
        </>
    )
}
