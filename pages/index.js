import { PrismaClient } from '@prisma/client'
import { useState } from 'react'
import { useRouter } from 'next/router'
// import Link from 'next/link'
import Head from 'next/head'
import ProductList from '../components/ProductList'
import ErrorBoundary from '../components/ErrorBoundary'
import { useUser } from '@auth0/nextjs-auth0'
function Header({ title }) {
    return <h1>{title ? title : 'Default title'}</h1>
}
export default function index({ dbProducts, error }) {
    const router = useRouter()

    const [products, editProducts] = useState(dbProducts || [])
    const { user, authError, isLoading } = useUser()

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
                                    <img src={user.picture} alt={user.name} />
                                    <button onClick={() => router.push("/api/auth/logout")}>Logout</button>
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