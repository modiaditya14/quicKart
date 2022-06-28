import React from 'react'
import Product from './Product'
import { v4 } from 'uuid'

export default function ProductList(props) {
    // console.log(props.products)
    return (
        <div>
            {props.products.map((product) => <Product key={v4()} info={product} />)}
        </div>
    )
}
