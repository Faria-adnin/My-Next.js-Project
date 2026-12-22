export const products = [
  {
    id: "1",
    name: "Container Operations Dashboard",
    image: "/products/container-operations.svg",
    imageAlt: "Illustration of stacked shipping containers at a port",
    description:
      "Track import and export container totals from one dashboard. Adjust each count, see the combined total at a glance, and get an alert when the configured capacity limit is exceeded.",
  },
  {
    id: "2",
    name: "Truck Gate Pass Records",
    image: "/products/truck-gate-pass.svg",
    imageAlt: "Illustration of a truck passing through a port gate",
    description:
      "Review truck entry records for a selected day, including each driver's name and gate pass number. The dated record list makes it easier for port teams to check vehicle movements at the gate.",
  },
  {
    id: "3",
    name: "Port Activity Overview",
    image: "/products/port-activity.svg",
    imageAlt: "Illustration of a port crane moving a container",
    description:
      "Bring key port activity into a clear operational view. Use container totals alongside truck gate pass records to follow activity across container handling and vehicle entry workflows.",
  },
] as const;
