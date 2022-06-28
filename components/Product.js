import React from 'react'

export default function Product(props) {
    return (
        <>
            <p>

                {props.info.name}
                <span className='price'>${props.info.price}</span>
                {props.info.desc ? <span className='desc'>{props.info.desc}</span> : null}

            </p>
            <style jsx>{`
                p{
                    border: 1px solid grey;  
                    display:grid;
                    width:clamp(max-content,33vw, 100%);
                }
                .price{
                    color: red;
                }
`}</style>
        </>
    )
}
