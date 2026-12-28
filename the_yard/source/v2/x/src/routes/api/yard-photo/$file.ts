import { createFileRoute } from "@tanstack/react-router";

const FILE = /^[0-9]+_[0-9a-f-]{36}_[0-9a-f-]{36}\.jpe?g$/i;

export const Route = createFileRoute("/api/yard-photo/$file")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const file = decodeURIComponent(params.file ?? "");
        if (!FILE.test(file)) return new Response("Not found", { status: 404 });
        const { getSessionUser } = await import("@/lib/auth/verify.server");
        const { memberByUserId } = await import("@/lib/people.functions");
        const user = await getSessionUser();
        if (!user || !(await memberByUserId(user.id))) return new Response("Not found", { status: 404 });
        const { yardPhotoIsStored } = await import("@/lib/movements.functions");
        if (!(await yardPhotoIsStored(file))) return new Response("Not found", { status: 404 });
        try {
          const { fetchYardPhoto } = await import("@/lib/fastfield.server");
          const { fastFieldAuthForPhoto } = await import("@/lib/companies.functions");
          const auth = await fastFieldAuthForPhoto(file);
          if (!auth) return new Response("Photo unavailable", { status: 404 });
          const photo = await fetchYardPhoto(file, auth);
          const copy = Uint8Array.from(photo.bytes);
          return new Response(copy, {
            headers: {
              "content-type": photo.type,
              "cache-control": "private, max-age=86400",
            },
          });
        } catch {
          return new Response("Photo unavailable", { status: 404 });
        }
      },
    },
  },
});
