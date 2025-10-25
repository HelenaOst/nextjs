import React from "react";
import {Metadata, NextPage} from "next";

export const metadata: Metadata = {
    title: "Add car",
}

type Props = {children: React.ReactNode};

const Layout = ({ children }: Props) => {
    return (
        <div>
            {children}
        </div>
    )
}

export default Layout;