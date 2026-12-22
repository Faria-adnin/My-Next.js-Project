import { Metadata } from "next";

export const metadata: Metadata = {
    title: {
        absolute: "My Blog",
    },
};
export default function blog() {
    return(
        <div>
            <h1>Blog Page</h1>
        </div>
    )
}