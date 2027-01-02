// Colonnes de la galerie en CSS pur : 1 (<= 480px), 2 (<= 768px), 3 au-delà.
// Le HTML servi a ainsi tout de suite le bon nombre de colonnes. Calculé en JavaScript,
// il s'affichait d'abord sur 3 colonnes : sur mobile, les images étaient assez petites pour
// être toutes proches de l'écran, et le navigateur les téléchargeait toutes d'un coup.
// `style` retire le `columnCount` en ligne posé par MUI, qui l'emporterait sur `sx`.
export const galleryColumns = {
  style: { columnCount: undefined },
  sx: {
    columnCount: 3,
    "@media (max-width: 768px)": { columnCount: 2 },
    "@media (max-width: 480px)": { columnCount: 1 },
  },
};
