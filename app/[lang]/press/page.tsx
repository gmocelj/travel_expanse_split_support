import { localizedSitePage } from "../../site-page-route"

const route = localizedSitePage("press")

export const dynamicParams = false
export const generateStaticParams = route.generateStaticParams
export const generateMetadata = route.generateMetadata
export default route.Page
