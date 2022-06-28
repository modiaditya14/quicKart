import { React } from 'react'
import { useRouter } from 'next/router'
export default function Product({ info }) {
    const router = useRouter()
    return (
        <>
            <div className='product'>
                <div className='pic'>
                    <img className="view"
                        onClick={() => router.push(`/product/${info.id}`)}
                        src="https://img.icons8.com/material/344/visible--v1.png" alt="Click to view" />
                    <img className='tn' src={info.thumbnail} width="auto" />
                </div>
                {info.title}
                <span className='price'>${info.price}</span>
                {info.description ? <span className='description'>{info.description}</span> : null}

            </div>
            <style jsx>{`
               
                .pic{
                    position: relative;
                    width: 100%
                    overflow: hidden;
                    
                }
                .product{
                    border-radius: 5px;
                    display:flex;
                    flex-direction: column;
                    overflow:hidden;
                    padding:0;
                    margin:0;
                }
                .product > *{
                    padding:0;
                    margin:0;
                    height:max-content;
                    transition: all .05s ease !important;
                }
               
                .price{
                    color: darkred;
                }

                .tn{
                    height:200px;
                    transition: all .05s ease
                }
                .view{
                    position: absolute; 
                    cursor: pointer;
                    right:0;
                    bottom:0;
                    width:0px;
                    background-color: white;
                    border-radius: 10% 0 0 0;
                    transition: all .05s ease
                }
            .product:hover .tn{
                    height: 220px;
            } 
            .product:hover{
                    font-size: 1.05em;
            }
            .product:hover .view{
                    width:40px;
            }
            .product:hover .price{
                font-size: 1.5em;
            }
`}</style>
        </>
    )
}
