import { useState, useId } from 'react'
import Link from 'next/link'
import Head from 'next/head'
import ProductList from '../components/ProductList'
// import uuidv4 from 'uuid/v4'


function Header({ title }) {
    return <h1>{title ? title : 'Default title'}</h1>
}
function getProducts() {
    return ([
        { name: 'Product 1', price: 100, desc: 'This is product 1' },
        { name: 'Product 2', price: 200 },

    ])
}
export default function index() {
    const [products, editProducts] = useState(getProducts() || [])
    return (
        <>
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
        </>
    )
}