import type { LoaderFunctionArgs } from "react-router";
import { authenticate } from "../shopify.server";

export const loader = async ({ request }: LoaderFunctionArgs) => {
  await authenticate.admin(request);
  return null;
};

export default function Index() {
  return (
    <s-page heading="Document Upload Dashboard">
      <s-section heading="Welcome">
        <s-paragraph>
          This is your app dashboard. Configure your document upload settings here.
        </s-paragraph>
      </s-section>
    </s-page>
  );
}
