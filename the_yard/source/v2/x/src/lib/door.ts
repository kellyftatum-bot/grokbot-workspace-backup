export const BONNEVILLE_DOOR = {
  id: "bonneville",
  name: "Bonneville Equipment",
  fastfield: true,
};

/** theyardbec.com is Bonneville's door. theyardnow.com is the host. */
export function yardDoor(): "bonneville" | "host" {
  if (typeof window === "undefined") return "host";
  const host = window.location.hostname.toLowerCase().replace(/\.$/, "");
  if (host === "theyardbec.com" || host === "www.theyardbec.com") return "bonneville";
  return "host";
}
