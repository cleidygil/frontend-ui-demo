'use client';
import * as React from "react";
import { useRouter } from "next/navigation";
const DevicesPage = () => {
   const router = useRouter();
    React.useEffect(() => {
      // Redirect to the list page when the component mounts
      router.push("/devices/list");
    }, [router]);
    return <div></div>;
};

export default DevicesPage;