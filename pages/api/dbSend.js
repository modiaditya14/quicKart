import { useUser } from '@auth0/nextjs-auth0'
import { useRouter } from 'next/router'
export default function dbSend({ addUser, addToCart }) {
    const router = useRouter()
    const { user, authError, isLoading } = useUser() || {}
    if (user) {
        addUser(user.email)
        router.back()
    }
    module.exports = { addToCart }
}
export const getServerSideProps = async () => {
    const { user, authError, isLoading } = useUser()
    const addUser = async (user) => {
        console.log("adding")

        const prisma = new PrismaClient()
        const dbuser = await prisma.user.upsert({
            where: { email: user.email },
            update: {},
            create: {
                email: user.email,
                name: user.name,
                picture: user.picture,
                cart: {}
            }
        })
    }
    const addToCart = async (id) => {

        const prisma = new PrismaClient()
        await prisma.$connect()

        const dbuser = await prisma.user.update({
            where: { id: user.id },
            data: {
                cart: {
                    create: {
                        id
                    }
                }
            }
        })
        await prisma.$disconnect()

    }
    if (isLoading) return { props: {}, isLoading }
    if (authError) return { props: {}, isLoading }
    if (!user) return { props: {}, isLoading }
    return {
        props: {
            addUser,
            addToCart
        }
    }
}
