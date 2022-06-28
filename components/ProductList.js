import React from 'react'
import Product from './Product'

export default function ProductList(props) {
    // console.log(props.products)
    return (
        <div>
            {props.products.map((product) => <Product info={product} />)}
        </div>
    )
}
