import React from 'react'
import Product from './Product'
import { v4 } from 'uuid'

export default function ProductList({ products }) {
    let results = 0
    return (
        <>
            <div className='filter'></div>
            <div className='pgrid'>
                {products.map((product) => {
                    if (product.stock > 0) {
                        results++
                        return <Product key={v4()} info={product} />
                    }
                })}
            </div>
            <div className='noofresults'>{results === 0 ? "No" : results} results found</div>
            <style jsx>{`
                .noofresults{
                    text-align:right
                }
                .pgrid{
                    display:grid;
                    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                    width:95%;
                    gap:20px;
                }
                .price{
                    color: darkred;
                }
`}</style>
        </>
    )
}
