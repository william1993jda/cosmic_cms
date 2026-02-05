import { redirect } from "next/navigation";

export async function getDataHome() {
    try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_URL}/objects/6966cb0e40088e3d7696de9a?pretty=true&read_key=${process.env.READ_KEY}&depth=1&props=slug,title,metadata,type`, {
            next: { revalidate: 120 },
        });

        if (!res.ok) {
            throw new Error("failed to fetch data for home page");
        }

        return res.json();
    } catch (error) {
        throw new Error("failed to fetch data for home page");
    }
}

export async function getSubMenu() {
    try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_URL}/objects?pretty=true&query=%7B%22type%22:%22pages%22%7D&limit=10&skip=0&read_key=${process.env.READ_KEY}&depth=1&props=slug,title`, {
            next: { revalidate: 120 },
        })

        if (!res.ok) {
            throw new Error("Failed to fetch data");
        }

        return res.json();
    } catch (error) {
        throw new Error("Failed to fetch submenu data");
    }
}

export async function getItemBySlug(itemSlug: string) {

    const baseUrl = await fetch(`${process.env.NEXT_PUBLIC_URL}/objects`, {
        next: { revalidate: 120 },
    })

    const queryParams = new URLSearchParams({
        query: JSON.stringify({
            slug: itemSlug
        }),
        props: 'slug,title,metadata,content,type',
        read_key: process.env.READ_KEY as string
    })

    const url = `${baseUrl.url}?${queryParams.toString()}`

    try {
        const res = await fetch(url, {
            next: { revalidate: 120 },
        })

        if (!res.ok) {
            throw new Error("Failed to fetch item by slug");
        }

        console.log(res)

        return res.json();
    } catch (error) {
        console.error(error);
        redirect('/');
    }
}
