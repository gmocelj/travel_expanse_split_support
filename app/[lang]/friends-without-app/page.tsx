import { localizedSitePage } from "../../site-page-route"

const route = localizedSitePage("friends-without-app")

export const dynamicParams = false
export const generateStaticParams = route.generateStaticParams
export const generateMetadata = route.generateMetadata
export default route.Page
