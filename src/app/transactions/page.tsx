// @flow
'use client';
import * as React from "react";
import { useRouter } from "next/navigation";
 const TransactionsPage = () => {
  const router = useRouter();
  React.useEffect(() => {
    // Redirect to the list page when the component mounts
    router.push("/transactions/list");
  }, [router]);
  return <div></div>;
};
export default TransactionsPage;