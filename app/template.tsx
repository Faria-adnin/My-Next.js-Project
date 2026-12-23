import PortIntro from "./_intro/PortIntro";

export default function Template({ children }: { children: React.ReactNode }) {
    return (
        <>
            <PortIntro />
            {children}
        </>
    );
}
