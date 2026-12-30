import manifest from "../manifest";

export const dynamic = "force-static";
export function GET() {
  return Response.json(
    { ...manifest(), theme_color: "#121316", background_color: "#121316" },
    {
      headers: { "Content-Type": "application/manifest+json" },
    },
  );
}
