import { getItemBySlug } from '@/utils/actions/get-data'
import styles from './styles.module.scss'
import { PostProps } from '../../../utils/post.type';

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
    const { objects }: PostProps = await getItemBySlug((await params).slug)
    console.log(JSON.stringify(objects, null, 2))

    return (
        <div className={styles.container}>
            <h1>Post: </h1>
        </div>
    )
}
