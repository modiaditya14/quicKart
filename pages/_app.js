// pages/_app.js
import React from 'react'
import { UserProvider, useUser } from '@auth0/nextjs-auth0'
import { addUser } from '../../index'

export default function App({ Component, pageProps }) {
    return (
        <UserProvider>
            <Component {...pageProps} />
        </UserProvider>
    )
}
export const useServerSideProps = async () => {
    const { user, authError, isLoading } = useUser()
    if (isLoading) return { props: {}, isLoading }
    if (authError) return { props: {}, isLoading }
    if (!user) return { props: {}, isLoading }
    addUser(user)
}