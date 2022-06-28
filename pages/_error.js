function Error({ statusCode, res }) {
    return (
        <p>
            {statusCode
                ? `An error  ${res} ${statusCode} occurred on server,`
                : 'An error occurred on client'}
        </p>
    )
}

Error.getInitialProps = ({ res, err }) => {
    const statusCode = res ? res.statusCode : err ? err.statusCode : 404
    return { statusCode, res }
}

export default Error