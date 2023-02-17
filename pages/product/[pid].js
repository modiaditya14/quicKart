import { useRouter } from 'next/router'
import { PrismaClient } from '@prisma/client'
import { addToCart } from '../api/dbSend'
const Product = ({ dbProduct }) => {
    const router = useRouter()
    return (<>
        <button onClick={router.back}>Back</button><br />
        <img src={dbProduct.thumbnail} />
        <p>
            {dbProduct.title}
        </p>
        <p>
            {dbProduct.price}<br />
            {dbProduct.description}<br />
            <img className="cart"
                onClick={() => addToCart(info.id)}
                src="https://img.icons8.com/material/344/add-shopping-cart--v1.png" alt="Add to cart" />
        </p>

    </>)
}
export const getServerSideProps = async (context) => {
    const prisma = new PrismaClient()
    const { pid } = context.query

    // Connect the client
    await prisma.$connect()
    // ... you will write your Prisma Client queries here
    const dbProduct = await prisma.products.findUnique({
        where: { id: pid }
    }
    )
    await prisma.$disconnect()
    return {
        props: {
            dbProduct
        }
    }
}
export default Product