import { redirect } from "next/navigation"

// The standalone Architecture page has been deconstructed. Its content now
// lives with each product: capture + ledger architecture on /product, gateway
// architecture on /interceptor.
export default function ArchitectureRedirect() {
  redirect("/product")
}
