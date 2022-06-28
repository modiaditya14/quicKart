import { useRouter } from 'next/router'
import { PrismaClient } from '@prisma/client'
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
            {dbProduct.stock}<br />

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