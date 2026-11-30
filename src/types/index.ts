export type LotStatus = "open" | "closed";

export interface Lot {
  id: string;
  lot_number: string;
  title: string;
  description: string;
  location: string;
  image_url: string;
  status: LotStatus;
  limit_value: number;
  deposit: number;
  deadline: string; // ISO
}

export interface TicketInfo {
  ticket_number: string;
  service_name: string;
  status: string;
  position_note: string | null;
  updated_at: string;
}
