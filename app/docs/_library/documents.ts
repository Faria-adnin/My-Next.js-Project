export const categories = [
    { name: "All Documents", icon: "▦" },
    { name: "User Manuals", icon: "📘" },
    { name: "Terms & Conditions", icon: "⚖️" },
    { name: "Product Catalogue", icon: "📦" },
    { name: "Operational Guidelines", icon: "⚓" },
    { name: "Policies & Procedures", icon: "🛡️" },
];

export type PortDocument = {
    id: string;
    title: string;
    description: string;
    category: string;
    keywords: string[];
    file?: string; // e.g. "/documents/pcs-user-manual.pdf" (inside public/)
    size?: string; // e.g. "2.4 MB"
    updated?: string; // YYYY-MM-DD
    cover?: string; // e.g. "/documents/covers/pcs.png"
};

// Sample entries. An entry without `file` is labelled "Sample" on the page.
export const documents: PortDocument[] = [
    { id: "pcs-manual", title: "PCS User Manual", category: "User Manuals",
      description: "Complete guide to using the Port Community System.", keywords: ["guide", "login", "system"] },
    { id: "terms", title: "Terms and Conditions", category: "Terms & Conditions",
      description: "Official terms and conditions governing PCS services.", keywords: ["legal", "agreement"] },
    { id: "catalogue", title: "Product Catalogue", category: "Product Catalogue",
      description: "Explore the available products and services within our port ecosystem.", keywords: ["products", "services"] },
    { id: "operations", title: "Port Operational Guidelines", category: "Operational Guidelines",
      description: "Guidelines and procedures related to port operations.", keywords: ["safety", "gate", "containers"] },
];
