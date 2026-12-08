import { useEffect, useState, type ReactNode } from "react";
import { useParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { migratedRedirectUrl } from "@/lib/migratedProjects";

/**
 * Enveloppe les pages candidat : si le poste a été migré vers la V2, le candidat
 * est envoyé sur le nouveau lien avant tout affichage (voir migratedProjects.ts).
 */
export function MigratedProjectGate({ children }: { children: ReactNode }) {
  const { slug, token } = useParams();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setReady(false);
    (async () => {
      let target: string | null = null;
      try {
        if (slug) {
          const { data: proj } = await supabase.from("projects").select("id").eq("slug", slug).maybeSingle();
          if (proj?.id && migratedRedirectUrl(proj.id)) {
            let status: string | null | undefined = undefined;
            if (token) {
              const { data: sess } = await supabase.rpc("candidate_get_session", { _token: token });
              status = ((sess as { status?: string } | null)?.status ?? null) as string | null;
            }
            target = migratedRedirectUrl(proj.id, status);
          }
        }
      } catch {
        target = null;
      }
      if (cancelled) return;
      if (target) window.location.replace(target);
      else setReady(true);
    })();
    return () => {
      cancelled = true;
    };
  }, [slug, token]);

  return ready ? <>{children}</> : null;
}
