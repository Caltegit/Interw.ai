// Postes migrés vers la V2 : id du poste → nouveau lien de candidature.
// Seul endroit à modifier pour ajouter un poste.
export const MIGRATED_PROJECTS: Record<string, string> = {
  // Morning
  "7ea73a6b-27d6-4dac-916b-2157a09a323d": "https://app.interw.com/apply/A5xdu766PR379xk1UTqwHEwpCLtIFeA1_VizgQloxVM",
  "e474333b-4867-4427-ae58-ea1547217ffc": "https://app.interw.com/apply/SxT--6ajH4CksLuwF8VQzoajjV2RNfqoVGMe-f90Pk8",
  "9b11b2e7-7967-402d-971a-7c2d01ee80bd": "https://app.interw.com/apply/lJh6ylC628IJ8xDh6_dlcjHTkooB3v5AWPwpa6ezd1I",
  // Ads up
  "b2bb0372-eb9e-44a4-87af-7a7aa708d843": "https://app.interw.com/apply/Efh0msOINzliPBlK9UaEw3SM0_ucLTxul-ZnwYQeddU",
  "0db16842-bb99-4981-b478-3ea4ec62732e": "https://app.interw.com/apply/pJJIxTh1bGGaEpxP5OWvoX2BrHMvFoMWL2PVGMCfRfg",
  "879edec8-8753-461a-8b40-31705840997b": "https://app.interw.com/apply/dvQZNw92hHy9JXYAaGWXILIxjJ8mLTjnUQyfbTMdO80",
  "f2240bfd-ad95-4ee6-b7cd-b26c01c3ebdf": "https://app.interw.com/apply/QSg4HcJGm6oDA7j8hqNDtZLM8p7JIMFUw61bBpfiqeY",
  // Interw
  "a391ab03-0c8a-4e99-89de-4f5c1f327edd": "https://app.interw.com/apply/M6hJmOY0BdUqa9RRu1lt-kEIOGkuDTMAGA8RaMJugLY",
  // Castalie
  "d43f3f87-d6b4-42eb-aea1-958aed7ac6ab": "https://app.interw.com/apply/afzyKu9ChklWnE69SCO9QPRYg7SyM3SFNtCS69XjbKk",
};

// Entretien pas encore commencé : le candidat peut être envoyé sur la V2.
const NOT_STARTED = ["pending", "video_viewed"];

/**
 * Lien V2 vers lequel envoyer le candidat, ou null s'il reste ici.
 * `sessionStatus` : undefined pour le lien public du poste, sinon le statut
 * de l'entretien du lien personnel (null si l'entretien est introuvable).
 */
export function migratedRedirectUrl(
  projectId: string | null | undefined,
  sessionStatus?: string | null,
): string | null {
  const url = projectId ? MIGRATED_PROJECTS[projectId] : undefined;
  if (!url) return null;
  if (sessionStatus === undefined || sessionStatus === null) return url;
  return NOT_STARTED.includes(sessionStatus) ? url : null;
}
