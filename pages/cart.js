import React from 'react'
import { PrismaClient } from '@prisma/client'
import { withPageAuthRequired, useUser } from '@auth0/nextjs-auth0'
export default function cart({ user, products }) {
    return (
        <>
            {
                products.map(product => (

                    <div>{product}</div>
                )
                )
            }
        </>)
}
export const getServerSideProps = withPageAuthRequired({
    returnTo: '/',
    async getServerSideProps() {
        const { authUser, authError, isLoading } = useUser() || {}
        const prisma = new PrismaClient()

        // Connect the client
        await prisma.$connect()
        // ... you will write your Prisma Client queries here
        const dbUser = await prisma.users?.findUnique({
            where: { email: authUser.email }
        }
        )
        let pList = dbUser?.cart || []
        await prisma.$disconnect()
        return {
            props: {
                products: pList
            }
        }
    }
})