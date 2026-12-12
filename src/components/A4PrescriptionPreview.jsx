import { EditorialSerifFormat } from './prescriptionFormats/EditorialSerifFormat.jsx';

export function A4PrescriptionPreview({ rx, clinic }) {
  return <EditorialSerifFormat rx={rx} clinic={clinic} />;
}
