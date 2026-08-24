import { Helmet } from 'react-helmet-async'
type SEOProps = {
    title?: string;
    description?: string;
    image?: string;
}

function SEO({ title, description, image }: SEOProps) {
    return (
        <>
            <Helmet>
                <html lang="en" />
                <title>{title ? title : "Welcome"}</title>
                <meta name="description" content={description} />
                <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
                <meta property="og:title" content={title} />
                <meta property="og:image" content={image} />
            </Helmet>
        </>
    );
};
export default SEO;