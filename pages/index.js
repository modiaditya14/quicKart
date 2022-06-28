import { PrismaClient } from '@prisma/client'
// import Error from 'next/error'  
import { useState } from 'react'
// import Link from 'next/link'
import Head from 'next/head'
import ProductList from '../components/ProductList'
import ErrorBoundary from '../components/ErrorBoundary'
function Header({ title }) {
    return <h1>{title ? title : 'Default title'}</h1>
}
export default function index({ dbProducts, error }) {
    const [products, editProducts] = useState(dbProducts || [])
    return (
        <>
            <ErrorBoundary>
                <Head>
                    <title>QuicKart</title>
                </Head>
                <div>
                    <Header title="QuicKart - India's fastest E-commerce" />
                    <ProductList products={products} />
                </div>
                <style jsx>{`
                div {       
    font-weight: bold;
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