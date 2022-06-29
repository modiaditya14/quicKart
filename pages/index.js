import { PrismaClient } from '@prisma/client'
import { useState } from 'react'
import { useRouter } from 'next/router'
import Head from 'next/head'

import ProductList from '../components/ProductList'
import ErrorBoundary from '../components/ErrorBoundary'
import DropDown from '../components/DropDown'

import { useUser } from '@auth0/nextjs-auth0'

function Header({ title }) {
    return <h1>{title ? title : 'Default title'}</h1>
}
export default function index({ dbProducts }) {
    const { user, authError, isLoading } = useUser()
    const router = useRouter()

    const [products,] = useState(dbProducts || [])

    if (isLoading) return <div>Loading...</div>
    if (authError) return <div>{authError.message}</div>


    return (
        <>
            <ErrorBoundary>
                <Head>
                    <title>QuicKart</title>
                </Head>
                <div>
                    <div id="profile">
                        {
                            (user && (
                                <>
                                    <DropDown
                                        main={
                                            <img src={user.picture} alt={user.name} />}
                                        items={
                                            [
                                                <div onClick={() => router.push("/profile")}>View Profile</div>,
                                                <div onClick={() => router.push("/cart")}>Go to Cart</div>,
                                                <div onClick={() => router.push("/api/auth/logout")}>Logout</div>,
                                            ]} />
                                </>
                            ) ||
                                (<button onClick={() => router.push("/api/auth/login")}>Login</button>)
                            )}
                    </div>
                    <Header title="QuicKart - India's fastest E-commerce" />
                    <ProductList products={products} />
                </div>
                <style jsx>{`
#profile {
    position: absolute;
    right: 0;
    top: 0;
    padding: 10px;
    width: 20ch;
    
}

#profile img {
    width: 50px;
    height: 50px;
    border-radius: 50%;
}

div {
    font-weight: bold;
}

button {
    background: #2867b5;
    border-radius: 28px;
    box-shadow: -2px 3px 4px #666666;
    color: #ffffff;
    font-size: 20px;
    width: 100px;
    padding: 10px 20px;
    cursor: pointer;
    background-image: linear-gradient(to right, #667eea, #764ba2, #6B8DD6, #8E37D7);
    box-shadow: 0 4px 15px 0 rgba(116, 79, 168, 0.75);
    transition: all .4s ease-in-out;
}
button:hover {
    background-position: 100% 0;
    transition: all .4s ease-in-out;
}
    `}</style>
            </ErrorBoundary>
        </>
    )
}
export const addUser = async () => {
    const { user, authError, isLoading } = useUser()

    const prisma = new PrismaClient()
    const dbuser = await prisma.user.upsert({
        where: { email: user.email },
        update: {},
        create: {
            email: user.email,
            name: user.name,
            picture: user.picture,
            cart: {}
        }
    })
}
export const addToCart = async (id) => {
    const { user, authError, isLoading } = useUser()

    const prisma = new PrismaClient()
    await prisma.$connect()

    const dbuser = await prisma.user.update({
        where: { id: user.id },
        data: {
            cart: {
                create: {
                    id
                }
            }
        }
    })
    await prisma.$disconnect()

}
export const getServerSideProps = async () => {
    const prisma = new PrismaClient()
    // Connect the client
    await prisma.$connect()
    // ... you will write your Prisma Client queries here
    const dbProducts = await prisma.products.findMany()
    await prisma.$disconnect()

    return {
        props: {
            dbProducts,
            // error: null
        }
    }
}