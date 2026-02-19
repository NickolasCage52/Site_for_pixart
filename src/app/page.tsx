import { JsonLdHome } from "@/components/JsonLdHome";
import { ClientHome } from "@/components/ClientHome";

export default function Home() {
  return (
    <div className="root-page">
      <JsonLdHome />
      <ClientHome />
    </div>
  );
}
