import type { PlanKey } from "@/components/PlanPicker";

/** Lo que la persona tocó, para mostrarle directo el aviso que le interesa. */
export interface AdvertiseRequest {
  plan?: PlanKey;
  /** Rubro o lugar del aviso, para que viaje en el mensaje con sus datos. */
  place?: string;
}

export const advertiseEvent = "infomar:advertise";

/**
 * Abre la ventana de avisos con el pago. Si la página no la tiene, el enlace sigue su curso normal.
 */
export function openAdvertising(event: { preventDefault: () => void }, request: AdvertiseRequest = {}) {
  const handled = !window.dispatchEvent(new CustomEvent(advertiseEvent, { detail: request, cancelable: true }));
  if (handled) event.preventDefault();
}
