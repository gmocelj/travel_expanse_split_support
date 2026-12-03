import { localizedSitePage } from "../../site-page-route"

const route = localizedSitePage("scan-receipts")

export const dynamicParams = false
export const generateStaticParams = route.generateStaticParams
export const generateMetadata = route.generateMetadata
export default route.Page
